import { Link } from 'react-router';
import { useResource } from '../store/useResource';
import Resource from '../components/Resource';
export default function Users() {
  const resource = useResource('users');
  return (
    <>
      <h1 className="mb-2 text-4xl font-bold text-emerald-950">Usuarios</h1>
      <p className="mb-6 text-stone-600">
        Selecciona un lector para consultar sus préstamos y fechas.
      </p>
      <Resource resource={resource}>
        {resource.data && (
          <div className="grid gap-4 sm:grid-cols-2">
            {resource.data.map((user) => (
              <Link
                data-testid="user-card"
                key={user.id}
                to={'/usuarios/' + user.id}
                className="panel flex items-center justify-between gap-3"
              >
                <span className="font-semibold">{user.name}</span>
                <span className="text-sm text-emerald-700">Ver préstamos →</span>
              </Link>
            ))}
            {!resource.data.length && <p>No existen usuarios registrados.</p>}
          </div>
        )}
      </Resource>
    </>
  );
}
