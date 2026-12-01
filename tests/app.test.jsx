import React from 'react';
import { render, screen, fireEvent, within, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { ApolloProvider } from '@apollo/client/react';
import { setupServer } from 'msw/node';
import { createHandlers } from '../src/mocks/handlers';
import { createApollo } from '../src/api/graphql';
import { DestinationsProvider } from '../src/context/DestinationsContext';
import { TripProvider } from '../src/context/TripContext';
import App from '../src/App';
import { currency } from '../src/lib/format';
const base = 'http://localhost/';
const server = setupServer();
const clients = [];
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
beforeEach(() => server.resetHandlers(...createHandlers(base, { latency: 0 })));
afterEach(() => {
  cleanup();
  clients.splice(0).forEach((client) => client.stop());
  server.resetHandlers();
});
afterAll(() => server.close());
function open(path = '/', scenario = '') {
  const client = createApollo({ uri: base + 'graphql', scenario });
  clients.push(client);
  return render(<MemoryRouter initialEntries={[path]}><ApolloProvider client={client}>
    <DestinationsProvider config={{ restUrl: base + 'api/destinations', scenario }}>
      <TripProvider><App /></TripProvider>
    </DestinationsProvider>
  </ApolloProvider></MemoryRouter>);
}
test('inicio: carga REST y navega al catálogo', async () => {
  open();
  expect(await screen.findByRole('heading', { name: 'San Pedro de Atacama' })).toBeInTheDocument();
  fireEvent.click(within(screen.getByRole('navigation', { name: 'Navegación principal' })).getByRole('link', { name: 'Destinos' }));
  expect(screen.getByRole('heading', { name: '¿Hacia dónde vamos?' })).toBeInTheDocument();
});
test('catálogo: filtra por texto sin tildes, región y limpia filtros', async () => {
  open('/destinos');
  await screen.findByRole('heading', { name: 'Río de Janeiro' });
  const input = screen.getByLabelText('Buscar destino o actividad');
  fireEvent.change(input, { target: { value: 'rio' } });
  expect(screen.getByRole('heading', { name: 'Río de Janeiro' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'San Pedro de Atacama' })).not.toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Región'), { target: { value: 'Chile' } });
  expect(screen.getByText('No encontramos destinos')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Limpiar filtros' }));
  expect(screen.getByRole('heading', { name: 'San Pedro de Atacama' })).toBeInTheDocument();
});
test('REST: error temporal y reintento recuperan catálogo', async () => {
  open('/destinos', 'rest-once');
  expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos consultar los destinos');
  fireEvent.click(screen.getByRole('button', { name: 'Volver a intentar' }));
  expect(await screen.findByRole('heading', { name: 'San Pedro de Atacama' })).toBeInTheDocument();
});
test('REST: catálogo vacío ofrece volver a consultar', async () => {
  open('/destinos', 'rest-empty');
  expect(await screen.findByText('No encontramos destinos')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Volver a consultar' })).toBeEnabled();
});
test('detalle: selecciona vuelo y hotel, calcula total, navega y descarta', async () => {
  open('/destinos/san-pedro');
  const flights = await screen.findAllByRole('button', { name: 'Elegir vuelo' });
  const hotels = await screen.findAllByRole('button', { name: 'Elegir hotel' });
  expect(flights.some((b) => b.disabled)).toBe(true);
  fireEvent.click(flights[0]);
  fireEvent.click(hotels[0]);
  expect(screen.getByRole('button', { name: 'Vuelo elegido ✓' })).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(screen.getByRole('link', { name: /Ver mi plan/ }));
  expect(screen.getByRole('heading', { name: 'Mi plan de viaje.' })).toBeInTheDocument();
  expect(screen.getByText(currency(139990 * 2 + 65990 * 5))).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Descartar mi plan' }));
  expect(screen.getByText('Tu próximo rumbo está por elegir.')).toBeInTheDocument();
});
test('GraphQL: error temporal permite recuperar las opciones', async () => {
  open('/destinos/san-pedro', 'gql-once');
  expect(await screen.findByRole('alert')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Volver a intentar' }));
  expect((await screen.findAllByRole('button', { name: 'Elegir vuelo' })).length).toBe(3);
});
test('GraphQL: fallo parcial conserva vuelos y avisa por hoteles', async () => {
  open('/destinos/san-pedro', 'partial');
  expect(await screen.findByText('No pudimos cargar los hoteles')).toBeInTheDocument();
  expect(screen.getAllByRole('button', { name: 'Elegir vuelo' })).toHaveLength(3);
});
test('GraphQL: destino sin disponibilidad muestra ambos estados vacíos', async () => {
  open('/destinos/rapa-nui');
  expect(await screen.findByText('Sin vuelos para estas fechas')).toBeInTheDocument();
  expect(screen.getByText('Sin hoteles para estas fechas')).toBeInTheDocument();
});
test('formulario: rechaza fechas inválidas y permite una nueva búsqueda', async () => {
  open('/destinos/san-pedro');
  await screen.findAllByRole('button', { name: 'Elegir vuelo' });
  const departure = screen.getByLabelText('Fecha de salida');
  const back = screen.getByLabelText('Fecha de regreso');
  fireEvent.change(back, { target: { value: departure.value } });
  fireEvent.click(screen.getByRole('button', { name: /Buscar opciones/ }));
  expect(back).toHaveAttribute('aria-invalid', 'true');
  fireEvent.change(back, { target: { value: '2027-01-16' } });
  fireEvent.change(screen.getByLabelText('Viajeros'), { target: { value: '3' } });
  fireEvent.click(screen.getByRole('button', { name: /Buscar opciones/ }));
  expect(await screen.findByText('6 NOCHES PARA DISFRUTAR')).toBeInTheDocument();
  expect(screen.getAllByRole('button', { name: 'Elegir vuelo' }).filter((b) => b.disabled)).toHaveLength(2);
});
test('ruta dinámica inexistente y ruta 404', async () => {
  const view = open('/destinos/inexistente');
  expect(await screen.findByText('No encontramos este destino')).toBeInTheDocument();
  view.unmount();
  open('/no-existe');
  expect(screen.getByRole('heading', { name: 'Este camino no está en el mapa.' })).toBeInTheDocument();
});
