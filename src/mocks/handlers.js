import { http, graphql, HttpResponse } from 'msw';
import { workouts } from './data';
export const handlers = [
    http.get('*/api/workouts', () => HttpResponse.json(workouts.map(({ id, title, duration, category, level }) => ({ id, title, duration, category, level })))),
    graphql.query('WorkoutDetail', ({ variables }) => {
        const workout = workouts.find((item) => item.id === variables.id);
        return HttpResponse.json({ data: { workout: workout || null } });
    }),
];
