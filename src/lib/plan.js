export const STORAGE_KEY = 'fittrack-plan-v1';
export function loadPlan(storage = localStorage) {
    try {
        const data = JSON.parse(storage.getItem(STORAGE_KEY) || '[]');
        return Array.isArray(data) ? data.filter((item) => item && typeof item.id === 'string' && typeof item.title === 'string' && Number.isFinite(item.duration) && typeof item.completed === 'boolean') : [];
    }
    catch {
        return [];
    }
}
export function savePlan(plan, storage = localStorage) {
    try {
        storage.setItem(STORAGE_KEY, JSON.stringify(plan));
        return true;
    }
    catch {
        return false;
    }
}
export function addWorkout(plan, workout) {
    if (plan.some((item) => item.id === workout.id))
        return plan;
    const { id, title, duration, category } = workout;
    return [...plan, { id, title, duration, category, completed: false }];
}
export function toggleWorkout(plan, id) {
    return plan.map((item) => item.id === id ? { ...item, completed: !item.completed } : item);
}
export function removeWorkout(plan, id) {
    return plan.filter((item) => item.id !== id);
}
export function summarize(plan) {
    const completed = plan.filter((item) => item.completed);
    return { total: plan.length, completed: completed.length, minutes: completed.reduce((sum, item) => sum + item.duration, 0), percent: plan.length ? Math.round(completed.length / plan.length * 100) : 0 };
}
