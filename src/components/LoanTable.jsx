import { Link } from 'react-router';
export default function LoanTable({ loans, kind }) {
  if (!loans.length) return <p className="text-stone-500">No existen préstamos registrados.</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr>
            <th>{kind === 'book' ? 'Usuario' : 'Libro'}</th>
            <th>Fecha de préstamo</th>
            <th>Devolución prevista</th>
            <th>Devolución real</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {loans.map((loan) => (
            <tr key={loan.id} data-testid="loan-row">
              <td>
                {kind === 'book' ? (
                  <Link to={'/usuarios/' + loan.user.id}>{loan.user.name}</Link>
                ) : (
                  <>
                    <Link to={'/libros/' + loan.book.id}>{loan.book.title}</Link>
                    <small className="block text-stone-500">
                      {loan.book.author} · ISBN {loan.book.isbn}
                    </small>
                  </>
                )}
              </td>
              <td>{loan.start}</td>
              <td>{loan.due}</td>
              <td>{loan.returned || 'Pendiente'}</td>
              <td>
                <span className={loan.returned ? 'pill returned' : 'pill active-loan'}>
                  {loan.returned ? 'Devuelto' : 'En préstamo'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
