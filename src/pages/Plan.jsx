import { Link } from 'react-router-dom';
import Intro from '../components/Intro';
import { summarize } from '../lib/plan';
export default function Plan({ plan, onToggle, onRemove }) {
    const stats = summarize(plan);
    return <><Intro eyebrow="CONSTANCIA SOBRE PERFECCIÓN" title="Mi plan">Organiza tus rutinas y registra tus entrenamientos completados.</Intro><div className="stats"><div><small>Planificados</small><strong>{stats.total}</strong></div><div><small>Completados</small><strong>{stats.completed}</strong></div><div><small>Minutos activos</small><strong>{stats.minutes}</strong></div></div><section className="panel"><label htmlFor="progress">Progreso: {stats.percent}%</label><progress id="progress" value={stats.percent} max="100"/>{plan.length ? <ul className="plan-list">{plan.map((item) => <li key={item.id}><div><h2>{item.title}</h2><p className="muted">{item.category} · {item.duration} min</p></div><div className="actions"><label><input type="checkbox" checked={item.completed} onChange={() => onToggle(item.id)} aria-label={'Completar ' + item.title}/>Completado</label><button className="secondary" onClick={() => onRemove(item.id)} aria-label={'Eliminar ' + item.title}>Eliminar</button></div></li>)}</ul> : <p>Tu plan está vacío. <Link to="/">Explorar entrenamientos</Link></p>}</section></>;
}
