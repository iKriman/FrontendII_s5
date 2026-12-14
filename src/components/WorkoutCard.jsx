import { Link } from 'react-router-dom';
export default function WorkoutCard({ workout }) {
    return <article className="workout-card"><div className={'card-art ' + workout.category.toLowerCase()} aria-hidden="true"><span>{workout.category === 'Cardio' ? '↗' : workout.category === 'Fuerza' ? '✦' : '◎'}</span><small>{workout.level}</small></div><div className="card-body"><p className="eyebrow">{workout.category} · {workout.duration} min</p><h2>{workout.title}</h2><Link className="button secondary" to={'/entrenamientos/' + workout.id} aria-label={'Ver detalle de ' + workout.title}>Ver detalle →</Link></div></article>;
}
