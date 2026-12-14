import { addWorkout, loadPlan, removeWorkout, savePlan, summarize, toggleWorkout, STORAGE_KEY } from '../src/lib/plan';
const workout = { id: 'a', title: 'Cardio', duration: 20, category: 'Cardio' };
beforeEach(() => localStorage.clear());
test('agrega sin duplicar', () => {
    const plan = addWorkout([], workout);
    expect(plan).toEqual([{ ...workout, completed: false }]);
    expect(addWorkout(plan, workout)).toBe(plan);
});
test('calcula progreso y minutos, conserva otros elementos', () => {
    const plan = addWorkout(addWorkout([], workout), { ...workout, id: 'b' });
    expect(summarize([])).toEqual({ total: 0, completed: 0, minutes: 0, percent: 0 });
    expect(summarize(toggleWorkout(plan, 'a'))).toEqual({ total: 2, completed: 1, minutes: 20, percent: 50 });
    expect(removeWorkout(plan, 'a')).toEqual([plan[1]]);
});
test('persiste y recupera datos válidos', () => {
    const plan = addWorkout([], workout);
    expect(savePlan(plan)).toBe(true);
    expect(loadPlan()).toEqual(plan);
});
test.each(['{', '{}', 'null'])('tolera almacenamiento inválido: %s', (raw) => {
    localStorage.setItem(STORAGE_KEY, raw);
    expect(loadPlan()).toEqual([]);
});
test('descarta entradas inválidas', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([null, {}, { ...workout, completed: false }]));
    expect(loadPlan()).toEqual([{ ...workout, completed: false }]);
});
test('tolera almacenamiento inaccesible', () => {
    const storage = { getItem: () => { throw new Error(); }, setItem: () => { throw new Error(); } };
    expect(loadPlan(storage)).toEqual([]);
    expect(savePlan([], storage)).toBe(false);
});
