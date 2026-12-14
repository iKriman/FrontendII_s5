import { setupServer } from 'msw/node';
import { http, graphql, HttpResponse } from 'msw';
import { handlers } from '../src/mocks/handlers';
import { listWorkouts, getWorkout } from '../src/api/workouts';
const server = setupServer(...handlers);
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
test('REST entrega resumen sin ejercicios', async () => {
    const items = await listWorkouts();
    expect(items).toHaveLength(6);
    expect(items[0]).not.toHaveProperty('exercises');
});
test('REST rechaza un contrato inválido', async () => {
    server.use(http.get('*/api/workouts', () => HttpResponse.json({ invalid: true })));
    await expect(listWorkouts()).rejects.toThrow('Respuesta inválida');
});
test('GraphQL recibe id y devuelve detalle', async () => {
    expect(await getWorkout('fuerza-1')).toMatchObject({ id: 'fuerza-1', calories: 230, exercises: expect.any(Array) });
});
test('GraphQL maneja fallo HTTP', async () => {
    server.use(graphql.query('WorkoutDetail', () => new HttpResponse(null, { status: 500 })));
    await expect(getWorkout('cardio-1')).rejects.toThrow('No fue posible consultar');
});
