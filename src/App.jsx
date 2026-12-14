import { useEffect, useState } from 'react';
import { NavLink, Route, Routes, useLocation } from 'react-router-dom';
import Catalog from './pages/Catalog';
import Detail from './pages/Detail';
import Plan from './pages/Plan';
import NotFound from './pages/NotFound';
import { addWorkout, loadPlan, removeWorkout, savePlan, toggleWorkout } from './lib/plan';
export default function App() {
    const [plan, setPlan] = useState(loadPlan);
    const [storageError, setStorageError] = useState(false);
    const { pathname } = useLocation();
    useEffect(() => { setStorageError(!savePlan(plan)); }, [plan]);
    useEffect(() => { document.getElementById('main-content')?.focus(); }, [pathname]);
    return <><a className="skip" href="#main-content" onClick={(event) => { event.preventDefault(); document.getElementById('main-content').focus(); }}>Saltar al contenido</a><header><div className="nav-wrap"><NavLink className="brand" to="/">FIT<span>TRACK</span><small> / 01</small></NavLink><nav aria-label="Principal"><NavLink to="/" end>Entrenamientos</NavLink><NavLink to="/mi-plan">Mi plan ({plan.length})</NavLink></nav></div></header><main id="main-content" tabIndex={-1}>{storageError && <p role="alert">No se pudo guardar el plan en este navegador.</p>}<Routes><Route path="/" element={<Catalog />}/><Route path="/entrenamientos/:id" element={<Detail key={pathname} plan={plan} onAdd={(item) => setPlan((current) => addWorkout(current, item))}/>}/><Route path="/mi-plan" element={<Plan plan={plan} onToggle={(id) => setPlan((current) => toggleWorkout(current, id))} onRemove={(id) => setPlan((current) => removeWorkout(current, id))}/>}/><Route path="*" element={<NotFound />}/></Routes></main><footer>FitTrack · Desarrollo Frontend II · Datos simulados con fines educativos.</footer></>;
}
