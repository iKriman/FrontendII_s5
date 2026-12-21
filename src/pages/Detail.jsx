import { Link, useParams } from 'react-router';
import { useResource } from '../store/useResource';
import Resource from '../components/Resource';
import LoanTable from '../components/LoanTable';
export default function Detail({ kind }) {
  const { id } = useParams();
  const resource = useResource(kind, id);
  const item = resource.data;
  return (
    <>
      <Link
        to={kind === 'book' ? '/' : '/usuarios'}
        className="mb-5 inline-block text-sm text-emerald-800"
      >
        ← Volver al listado
      </Link>
      <Resource resource={resource}>
        {item ? (
          <>
            <section className="panel mb-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-emerald-700">
                {kind === 'book' ? item.genre : 'Ficha de usuario'}
              </p>
              <h1 className="text-3xl font-bold text-emerald-950">
                {kind === 'book' ? item.title : item.name}
              </h1>
              {kind === 'book' && (
                <>
                  <p className="mt-2 text-stone-600">
                    {item.author} · ISBN {item.isbn}
                  </p>
                  <p className="mt-3 font-semibold">
                    {item.available} disponibles · {item.borrowed} prestadas · {item.copies} en
                    total
                  </p>
                </>
              )}
            </section>
            <section className="panel">
              <h2 className="mb-4 text-xl font-bold">Historial de préstamos</h2>
              <LoanTable kind={kind} loans={item.loans} />
            </section>
          </>
        ) : (
          <p className="panel">Registro no encontrado.</p>
        )}
      </Resource>
    </>
  );
}
