import { useState } from 'react';
import Intro from '../components/Intro';
import ResourceState from '../components/ResourceState';
import WorkoutCard from '../components/WorkoutCard';
import { listWorkouts } from '../api/workouts';
import { useResource } from '../lib/useResource';
import { categories } from '../mocks/data';
export default function Catalog() {
    const resource = useResource(listWorkouts);
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('Todas');
    const items = (resource.data || []).filter((item) => item.title.toLowerCase().includes(query.trim().toLowerCase()) && (category === 'Todas' || item.category === category));
    return <><Intro eyebrow="TU RITMO, TU META" title="Encuentra tu entrenamiento">Explora rutinas y construye un plan que se adapte a tu día.</Intro><div className="filters"><label>Buscar entrenamiento<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ej. fuerza"/></label><label>Categoría<select value={category} onChange={(event) => setCategory(event.target.value)}>{['Todas', ...categories].map((item) => <option key={item}>{item}</option>)}</select></label></div><ResourceState resource={resource}><p role="status" className="muted">{items.length} entrenamientos disponibles</p>{items.length ? <div className="cards">{items.map((item) => <WorkoutCard key={item.id} workout={item}/>)}</div> : <p className="notice">No encontramos entrenamientos.</p>}</ResourceState></>;
}
