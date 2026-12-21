import { Routes, Route, Link } from 'react-router';
import Layout from './components/Layout';
import Catalog from './pages/Catalog';
import Users from './pages/Users';
import Detail from './pages/Detail';
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Catalog />} />
        <Route path="usuarios" element={<Users />} />
        <Route path="usuarios/:id" element={<Detail kind="user" />} />
        <Route path="libros/:id" element={<Detail kind="book" />} />
        <Route
          path="*"
          element={
            <section className="panel">
              <h1 className="text-2xl font-bold">Página no encontrada</h1>
              <Link to="/">Volver al catálogo</Link>
            </section>
          }
        />
      </Route>
    </Routes>
  );
}
