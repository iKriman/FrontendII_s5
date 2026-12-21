import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { filterBooks, setGenre, setQuery } from '../store/library';
import { useResource } from '../store/useResource';
import Resource from '../components/Resource';

export default function Catalog() {
  const resource = useResource('books');
  const { genre, query } = useSelector((state) => state.library);
  const dispatch = useDispatch();
  const data = resource.data;
  const visible = data ? filterBooks(data.books, genre, query) : [];
  return (
    <>
      <section className="mb-7 rounded-3xl bg-emerald-950 px-7 py-9 text-white">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-200">
          Colección de la biblioteca
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight">Catálogo de libros</h1>
        <p className="mt-2 max-w-xl text-emerald-100">
          Consulta la disponibilidad y los lectores que tienen ejemplares en préstamo.
        </p>
      </section>
      <Resource resource={resource}>
        {data && (
          <>
            <div className="mb-6 grid grid-cols-3 gap-3">
              {[
                ['Títulos', data.books.length],
                ['Disponibles', data.books.reduce((sum, b) => sum + b.available, 0)],
                ['Prestados', data.books.reduce((sum, b) => sum + b.borrowed, 0)],
              ].map(([label, value]) => (
                <div key={label} className="panel">
                  <span className="text-sm text-stone-500">{label}</span>
                  <strong className="block text-3xl text-emerald-950">{value}</strong>
                </div>
              ))}
            </div>
            <div className="panel mb-5 grid gap-4 sm:grid-cols-2">
              <label>
                Buscar por título, autor o ISBN
                <input
                  data-testid="search"
                  value={query}
                  onChange={(e) => dispatch(setQuery(e.target.value))}
                  placeholder="Buscar libros"
                />
              </label>
              <label>
                Género literario
                <select
                  data-testid="genre"
                  value={genre}
                  onChange={(e) => dispatch(setGenre(e.target.value))}
                >
                  {['Todos', ...data.genres].map((g) => (
                    <option key={g}>{g}</option>
                  ))}
                </select>
              </label>
            </div>
            <p role="status" className="mb-3 text-sm text-stone-500">
              {visible.length} títulos · máximo 10 por género
            </p>
            {visible.length ? (
              <div data-testid="book-grid" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((book) => (
                  <article data-testid="book-card" key={book.id} className="panel flex flex-col">
                    <div className="mb-4 flex items-start justify-between gap-2">
                      <span className="pill returned">{book.genre}</span>
                      <span className="text-xs font-semibold text-stone-500">ISBN {book.isbn}</span>
                    </div>
                    <h2 className="text-xl font-bold text-emerald-950">{book.title}</h2>
                    <p className="mb-4 text-sm text-stone-600">{book.author}</p>
                    <div className="mb-4 grid grid-cols-2 gap-2 rounded-xl bg-stone-100 p-3 text-sm">
                      <span>
                        Disponibles{' '}
                        <strong data-testid="available" className="block text-xl text-emerald-800">
                          {book.available}
                        </strong>
                      </span>
                      <span>
                        Prestadas{' '}
                        <strong data-testid="borrowed" className="block text-xl">
                          {book.borrowed}
                        </strong>
                      </span>
                    </div>
                    <p className="text-xs font-semibold uppercase text-stone-500">
                      Lectores actuales
                    </p>
                    <p className="mb-4 text-sm">
                      {book.borrowers.length
                        ? book.borrowers.map((u) => u.name).join(', ')
                        : 'Sin préstamos activos'}
                    </p>
                    <Link
                      data-testid="book-detail"
                      className="primary mt-auto text-center"
                      to={'/libros/' + book.id}
                    >
                      Ver detalle
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <p className="panel">No encontramos libros con esos filtros.</p>
            )}
          </>
        )}
      </Resource>
    </>
  );
}
