import { render, screen, fireEvent, within, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { Provider } from 'react-redux';
import { setupServer } from 'msw/node';
import { http, graphql, HttpResponse, delay } from 'msw';
import { handlers } from '../src/mocks/handlers';
import { catalogue, bookDetail, userDetail } from '../src/mocks/data';
import { makeStore, filterBooks, loadResource } from '../src/store/library';
import { getBooks, getUsers, getDetail } from '../src/api/library';
import App from '../src/App';
const server = setupServer(...handlers);
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
function open(path = '/') {
  const store = makeStore();
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </Provider>,
  );
  return store;
}
test('REST catálogo y cómputo consistente de ejemplares', async () => {
  const { books, genres } = await getBooks();
  expect(genres).toHaveLength(4);
  for (const book of books) {
    expect(book.available + book.borrowed).toBe(book.copies);
    expect(book.borrowers).toHaveLength(book.borrowed);
  }
  expect(await getUsers()).toHaveLength(4);
});
test('GraphQL devuelve usuario, libro y registro inexistente', async () => {
  expect(await getDetail('book', 'b1')).toMatchObject({ borrowed: 2, available: 3 });
  expect(await getDetail('user', 'u1')).toMatchObject({
    name: 'Camila Rojas',
    loans: expect.any(Array),
  });
  expect(bookDetail('missing')).toBeNull();
  expect(userDetail('missing')).toBeNull();
});
test('máximo diez por género y búsqueda', () => {
  const book = catalogue()[0];
  const items = Array.from({ length: 15 }, (_, i) => ({ ...book, id: String(i) }));
  expect(filterBooks(items, 'Todos', '')).toHaveLength(10);
  expect(filterBooks(items, 'Narrativa', book.isbn)).toHaveLength(10);
  expect(filterBooks(items, 'Poesía', '')).toHaveLength(0);
  expect(filterBooks(items, 'Todos', 'zzzz')).toHaveLength(0);
});
test('catálogo filtra, busca, conserva estado al navegar y muestra detalle', async () => {
  open();
  expect(await screen.findByText('La casa de los espíritus')).toBeInTheDocument();
  fireEvent.change(screen.getByTestId('genre'), { target: { value: 'Narrativa' } });
  expect(screen.getAllByTestId('book-card')).toHaveLength(2);
  fireEvent.change(screen.getByTestId('search'), { target: { value: 'xxxx' } });
  expect(screen.getByText('No encontramos libros con esos filtros.')).toBeInTheDocument();
  fireEvent.change(screen.getByTestId('search'), { target: { value: 'Allende' } });
  const card = screen.getByTestId('book-card');
  expect(within(card).getByTestId('available')).toHaveTextContent('3');
  expect(within(card).getByTestId('borrowed')).toHaveTextContent('2');
  fireEvent.click(within(card).getByTestId('book-detail'));
  expect(
    await screen.findByRole('heading', { name: 'La casa de los espíritus' }),
  ).toBeInTheDocument();
  expect(screen.getAllByTestId('loan-row')).toHaveLength(2);
  fireEvent.click(screen.getByText('Camila Rojas'));
  expect(await screen.findByRole('heading', { name: 'Camila Rojas' })).toBeInTheDocument();
  expect(screen.getByText(/ISBN 9780525433477/)).toBeInTheDocument();
  fireEvent.click(screen.getByTestId('nav-books'));
  expect(await screen.findByTestId('book-card')).toBeInTheDocument();
  expect(screen.getByTestId('search')).toHaveValue('Allende');
});
test('usuarios e historial de devoluciones', async () => {
  open('/usuarios');
  fireEvent.click(await screen.findByText('Matías Soto'));
  expect(await screen.findByText('Devuelto')).toBeInTheDocument();
  expect(screen.getByText('2026-11-19')).toBeInTheDocument();
  expect(screen.getByText('En préstamo')).toBeInTheDocument();
});
test('usuario sin préstamos', async () => {
  open('/usuarios/u4');
  expect(await screen.findByText('No existen préstamos registrados.')).toBeInTheDocument();
});
test('usuario inexistente', async () => {
  open('/usuarios/no');
  expect(await screen.findByText('Registro no encontrado.')).toBeInTheDocument();
});
test('ruta no encontrada y foco accesible', () => {
  open('/otra');
  expect(screen.getByText('Página no encontrada')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Saltar al contenido'));
  expect(screen.getByRole('main')).toHaveFocus();
});
test('REST error de red y recuperación en interfaz', async () => {
  server.use(http.get('*/api/books', () => HttpResponse.error(), { once: true }));
  open();
  expect(await screen.findByRole('alert')).toHaveTextContent('No hay conexión');
  fireEvent.click(screen.getByTestId('retry'));
  expect(await screen.findByText('Dune')).toBeInTheDocument();
});
test('REST JSON inválido', async () => {
  server.use(http.get('*/api/books', () => new HttpResponse('no-json')));
  await expect(getBooks()).rejects.toThrow('información inválida');
});
test('REST contrato inválido y HTTP', async () => {
  server.use(
    http.get('*/api/books', () => HttpResponse.json({})),
    http.get('*/api/users', () => HttpResponse.json({})),
  );
  await expect(getBooks()).rejects.toThrow('formato inválido');
  await expect(getUsers()).rejects.toThrow('formato inválido');
  server.use(http.get('*/api/books', () => new HttpResponse(null, { status: 503 })));
  await expect(getBooks()).rejects.toThrow('no está disponible');
});
test('GraphQL error y recuperación', async () => {
  server.use(
    graphql.query('BookDetail', () => HttpResponse.json({ errors: [{ message: 'error' }] }), {
      once: true,
    }),
  );
  open('/libros/b1');
  expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo consultar');
  fireEvent.click(screen.getByTestId('retry'));
  expect(
    await screen.findByRole('heading', { name: 'La casa de los espíritus' }),
  ).toBeInTheDocument();
});
test('GraphQL contrato inválido', async () => {
  server.use(graphql.query('UserDetail', () => HttpResponse.json({ data: {} })));
  await expect(getDetail('user', 'u1')).rejects.toThrow('formato inválido');
});
test('respuesta tardía no sobrescribe navegación ni datos más nuevos', async () => {
  let unblock;
  const gate = new Promise((resolve) => {
    unblock = resolve;
  });
  server.use(
    http.get(
      '*/api/books',
      async () => {
        await gate;
        return HttpResponse.json({ books: [], genres: [] });
      },
      { once: true },
    ),
  );
  const store = open();
  fireEvent.click(screen.getByTestId('nav-users'));
  expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
  await act(async () => {
    await store.dispatch(loadResource({ kind: 'books' }));
    unblock();
    await delay(30);
  });
  expect(screen.getByRole('heading', { name: 'Usuarios' })).toBeInTheDocument();
  expect(store.getState().library.resources.books.data.books.length).toBeGreaterThan(0);
});
test('usuarios vacíos', async () => {
  server.use(http.get('*/api/users', () => HttpResponse.json([])));
  open('/usuarios');
  expect(await screen.findByText('No existen usuarios registrados.')).toBeInTheDocument();
});
test('libro sin préstamos', async () => {
  open('/libros/b2');
  expect(await screen.findByText('No existen préstamos registrados.')).toBeInTheDocument();
});
