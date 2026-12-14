import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { setupServer } from 'msw/node';
import { http, graphql, HttpResponse, delay } from 'msw';
import App from '../src/App';
import { handlers } from '../src/mocks/handlers';
import { STORAGE_KEY } from '../src/lib/plan';
const server = setupServer(...handlers);
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
beforeEach(() => localStorage.clear());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
const open = (path = '/') => render(<MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><App /></MemoryRouter>);
const click = (name) => fireEvent.click(screen.getByRole('button', { name }));
test('carga catálogo REST y muestra las tres categorías', async () => {
    open();
    expect(screen.getByText('Cargando entrenamientos…')).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Cardio esencial' })).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(6);
    expect(screen.getByRole('heading', { name: 'Pausa activa' })).toBeInTheDocument();
});
test('filtra por categoría y texto y muestra estado vacío', async () => {
    open();
    await screen.findByText('6 entrenamientos disponibles');
    fireEvent.change(screen.getByLabelText('Categoría'), { target: { value: 'Fuerza' } });
    expect(screen.getAllByRole('article')).toHaveLength(2);
    fireEvent.change(screen.getByLabelText('Buscar entrenamiento'), { target: { value: '  TREN  ' } });
    expect(screen.getAllByRole('article')).toHaveLength(1);
    fireEvent.change(screen.getByLabelText('Buscar entrenamiento'), { target: { value: 'xyz' } });
    expect(screen.getByText('No encontramos entrenamientos.')).toBeInTheDocument();
});
test('navega al detalle GraphQL y muestra repeticiones y calorías', async () => {
    open();
    fireEvent.click(await screen.findByRole('link', { name: 'Ver detalle de Cardio esencial' }));
    expect(await screen.findByText('Jumping jacks')).toBeInTheDocument();
    expect(screen.getByText('3 × 15')).toBeInTheDocument();
    expect(screen.getByText(/180 kcal estimadas/)).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveFocus();
    fireEvent.click(screen.getByRole('link', { name: /Volver al catálogo/ }));
    expect(await screen.findByText('6 entrenamientos disponibles')).toBeInTheDocument();
});
test('registra, completa, desmarca y elimina entrenamiento', async () => {
    open('/entrenamientos/cardio-1');
    await screen.findByText('Jumping jacks');
    click('Añadir a mi plan');
    expect(screen.getByRole('button', { name: 'Añadido a mi plan' })).toBeDisabled();
    fireEvent.click(screen.getByRole('link', { name: /Ir a mi plan/ }));
    expect(screen.getByText('Progreso: 0%')).toBeInTheDocument();
    const checkbox = screen.getByRole('checkbox', { name: 'Completar Cardio esencial' });
    fireEvent.click(checkbox);
    expect(screen.getByText('Progreso: 100%')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY))[0].completed).toBe(true);
    fireEvent.click(checkbox);
    expect(screen.getByText('Progreso: 0%')).toBeInTheDocument();
    click('Eliminar Cardio esencial');
    expect(screen.getByText(/Tu plan está vacío/)).toBeInTheDocument();
});
test('recupera el plan guardado', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([{ id: 'x', title: 'Rutina guardada', duration: 15, category: 'Cardio', completed: true }]));
    open('/mi-plan');
    expect(screen.getByText('Rutina guardada')).toBeInTheDocument();
    expect(screen.getByText('Progreso: 100%')).toBeInTheDocument();
});
test('maneja error REST y reintenta', async () => {
    server.use(http.get('*/api/workouts', () => new HttpResponse(null, { status: 503 }), { once: true }));
    open();
    expect(await screen.findByRole('alert')).toHaveTextContent('No fue posible cargar');
    click('Reintentar');
    expect(await screen.findByText('6 entrenamientos disponibles')).toBeInTheDocument();
});
test('maneja catálogo vacío', async () => {
    server.use(http.get('*/api/workouts', () => HttpResponse.json([])));
    open();
    expect(await screen.findByText('No encontramos entrenamientos.')).toBeInTheDocument();
});
test('maneja error GraphQL y reintenta', async () => {
    server.use(graphql.query('WorkoutDetail', () => HttpResponse.json({ errors: [{ message: 'Servicio no disponible' }] }), { once: true }));
    open('/entrenamientos/cardio-1');
    expect(await screen.findByRole('alert')).toHaveTextContent('Servicio no disponible');
    click('Reintentar');
    expect(await screen.findByText('Jumping jacks')).toBeInTheDocument();
});
test('maneja detalle inexistente', async () => {
    open('/entrenamientos/inexistente');
    expect(await screen.findByText('Entrenamiento no encontrado.')).toBeInTheDocument();
});
test('ruta 404 y enlace accesible', async () => {
    open('/otra-ruta');
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('link', { name: 'Saltar al contenido' }));
    expect(screen.getByRole('main')).toHaveFocus();
    fireEvent.click(screen.getByRole('link', { name: 'Volver al inicio' }));
    expect(await screen.findByText('6 entrenamientos disponibles')).toBeInTheDocument();
});
test('avisa si el almacenamiento falla', () => {
    const spy = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Sin espacio'); });
    try {
        open('/mi-plan');
        expect(screen.getByRole('alert')).toHaveTextContent('No se pudo guardar');
    }
    finally {
        spy.mockRestore();
    }
});
test('ignora respuesta tardía al abandonar catálogo', async () => {
    server.use(http.get('*/api/workouts', async () => { await delay(50); return HttpResponse.json([]); }));
    open();
    fireEvent.click(screen.getByRole('link', { name: 'Mi plan (0)' }));
    await waitFor(() => expect(screen.getByRole('heading', { name: 'Mi plan' })).toBeInTheDocument());
});
