export default function ResourceState({ resource, children }) {
    if (resource.loading)
        return <p role="status" className="notice">Cargando entrenamientos…</p>;
    if (resource.error)
        return <div role="alert" className="notice"><p>{resource.error}</p><button onClick={resource.retry}>Reintentar</button></div>;
    return children;
}
