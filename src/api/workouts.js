export async function listWorkouts() {
    const response = await fetch(new URL('api/workouts', document.baseURI).href);
    if (!response.ok)
        throw new Error('No fue posible cargar los entrenamientos.');
    const data = await response.json();
    if (!Array.isArray(data))
        throw new Error('Respuesta inválida.');
    return data;
}
export async function getWorkout(id) {
    const response = await fetch(new URL('graphql', document.baseURI).href, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ operationName: 'WorkoutDetail', query: 'query WorkoutDetail($id: ID!) { workout(id: $id) { id title duration category level calories exercises { name reps } } }', variables: { id } }),
    });
    if (!response.ok)
        throw new Error('No fue posible consultar el entrenamiento.');
    const result = await response.json();
    if (result.errors?.length)
        throw new Error(result.errors[0].message);
    return result.data.workout;
}
