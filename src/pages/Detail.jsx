import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import Intro from '../components/Intro';
import ResourceState from '../components/ResourceState';
import { getWorkout } from '../api/workouts';
import { useResource } from '../lib/useResource';
export default function Detail({ plan, onAdd }) {
    const { id } = useParams();
    const loader = useCallback(() => getWorkout(id), [id]);
    const resource = useResource(loader);
    const item = resource.data;
    const added = plan.some((entry) => entry.id === id);
    return <><Link to="/">← Volver al catálogo</Link><ResourceState resource={resource}>{item ? <><Intro eyebrow={item.category} title={item.title}>Nivel {item.level} · {item.duration} minutos · {item.calories} kcal estimadas</Intro><section className="panel"><h2>Ejercicios</h2><table><thead><tr><th scope="col">Ejercicio</th><th scope="col">Repeticiones / duración</th></tr></thead><tbody>{item.exercises.map((exercise) => <tr key={exercise.name}><td>{exercise.name}</td><td>{exercise.reps}</td></tr>)}</tbody></table><div className="actions"><button disabled={added} onClick={() => onAdd(item)}>{added ? 'Añadido a mi plan' : 'Añadir a mi plan'}</button><Link to="/mi-plan">Ir a mi plan →</Link></div></section></> : <p className="notice">Entrenamiento no encontrado.</p>}</ResourceState></>;
}
