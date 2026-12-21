export const genres = ['Narrativa', 'Ciencia ficción', 'Historia', 'Poesía'];
export const books = [
  ['b1', 'La casa de los espíritus', 'Isabel Allende', '9780525433477', 'Narrativa', 5],
  ['b2', 'Cien años de soledad', 'Gabriel García Márquez', '9780307474728', 'Narrativa', 4],
  ['b3', 'Fahrenheit 451', 'Ray Bradbury', '9781451673319', 'Ciencia ficción', 3],
  ['b4', 'Dune', 'Frank Herbert', '9780441172719', 'Ciencia ficción', 4],
  ['b5', 'Sapiens', 'Yuval Noah Harari', '9780062316097', 'Historia', 3],
  ['b6', 'Breve historia del tiempo', 'Stephen Hawking', '9780553380163', 'Historia', 2],
  ['b7', 'Veinte poemas de amor', 'Pablo Neruda', '9780143039969', 'Poesía', 3],
  ['b8', 'Desolación', 'Gabriela Mistral', '9789561114142', 'Poesía', 2],
].map(([id, title, author, isbn, genre, copies]) => ({ id, title, author, isbn, genre, copies }));
export const users = [
  { id: 'u1', name: 'Camila Rojas' },
  { id: 'u2', name: 'Matías Soto' },
  { id: 'u3', name: 'Valentina Pérez' },
  { id: 'u4', name: 'Diego Morales' },
];
export const loans = [
  { id: 'p1', bookId: 'b1', userId: 'u1', start: '2026-12-02', due: '2026-12-23', returned: null },
  { id: 'p2', bookId: 'b1', userId: 'u2', start: '2026-12-04', due: '2026-12-25', returned: null },
  { id: 'p3', bookId: 'b3', userId: 'u3', start: '2026-12-05', due: '2026-12-26', returned: null },
  { id: 'p4', bookId: 'b6', userId: 'u1', start: '2026-12-07', due: '2026-12-28', returned: null },
  {
    id: 'p5',
    bookId: 'b7',
    userId: 'u2',
    start: '2026-11-01',
    due: '2026-11-22',
    returned: '2026-11-19',
  },
];
export function catalogue() {
  return books.map((book) => {
    const current = loans.filter((loan) => loan.bookId === book.id && !loan.returned);
    return {
      ...book,
      borrowed: current.length,
      available: book.copies - current.length,
      borrowers: current.map((loan) => users.find((user) => user.id === loan.userId)),
    };
  });
}
export function bookDetail(id) {
  const book = catalogue().find((item) => item.id === id);
  return book
    ? {
        ...book,
        loans: loans
          .filter((loan) => loan.bookId === id)
          .map((loan) => ({ ...loan, user: users.find((user) => user.id === loan.userId) })),
      }
    : null;
}
export function userDetail(id) {
  const user = users.find((item) => item.id === id);
  return user
    ? {
        ...user,
        loans: loans
          .filter((loan) => loan.userId === id)
          .map((loan) => ({ ...loan, book: books.find((book) => book.id === loan.bookId) })),
      }
    : null;
}
