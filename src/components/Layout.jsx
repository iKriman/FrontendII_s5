import { useEffect, useRef } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
export default function Layout() {
  const ref = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => {
    ref.current?.focus();
  }, [pathname]);
  return (
    <>
      <a
        className="skip"
        href="#contenido"
        onClick={(event) => {
          event.preventDefault();
          ref.current?.focus();
        }}
      >
        Saltar al contenido
      </a>
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5">
          <NavLink to="/" className="flex items-center gap-3 font-bold text-emerald-950">
            <span
              className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-900 text-xl text-white"
              aria-hidden="true"
            >
              L
            </span>
            <span>
              Lecturas para Todos
              <small className="block text-xs font-normal text-stone-500">
                Biblioteca · Gestión de préstamos
              </small>
            </span>
          </NavLink>
          <nav aria-label="Principal" className="flex gap-2 text-sm">
            <NavLink to="/" end data-testid="nav-books">
              Catálogo
            </NavLink>
            <NavLink to="/usuarios" data-testid="nav-users">
              Usuarios
            </NavLink>
          </nav>
        </div>
      </header>
      <main
        ref={ref}
        tabIndex={-1}
        id="contenido"
        className="mx-auto min-h-[78vh] max-w-6xl px-5 py-8 outline-none"
      >
        <Outlet />
      </main>
      <footer className="border-t border-stone-200 py-5 text-center text-sm text-stone-500">
        Lecturas para Todos · Sistema de demostración · Datos ficticios
      </footer>
    </>
  );
}
