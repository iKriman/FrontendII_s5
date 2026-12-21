export default function Resource({ resource, children }) {
  if (resource.status === 'loading')
    return (
      <p role="status" className="panel">
        Cargando información…
      </p>
    );
  if (resource.status === 'error')
    return (
      <div role="alert" className="panel">
        <p>{resource.error}</p>
        <button data-testid="retry" onClick={resource.retry} className="primary mt-3">
          Reintentar
        </button>
      </div>
    );
  return children;
}
