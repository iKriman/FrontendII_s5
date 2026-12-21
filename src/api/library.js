async function request(path, options) {
  let response;
  try {
    response = await fetch(new URL(path, document.baseURI).href, options);
  } catch {
    throw new Error('No hay conexión con la biblioteca. Intenta nuevamente.');
  }
  if (!response.ok) throw new Error('El servicio no está disponible. Intenta nuevamente.');
  try {
    return await response.json();
  } catch {
    throw new Error('El servicio devolvió información inválida.');
  }
}
export async function getBooks() {
  const data = await request('api/books');
  if (!Array.isArray(data?.books) || !Array.isArray(data?.genres))
    throw new Error('El catálogo tiene un formato inválido.');
  return data;
}
export async function getUsers() {
  const data = await request('api/users');
  if (!Array.isArray(data)) throw new Error('El listado de usuarios tiene un formato inválido.');
  return data;
}
const queries = {
  book: 'query BookDetail($id: ID!) { book(id: $id) { id title author isbn genre copies borrowed available loans { id start due returned user { id name } } } }',
  user: 'query UserDetail($id: ID!) { user(id: $id) { id name loans { id start due returned book { id title author isbn } } } }',
};
export async function getDetail(kind, id) {
  const result = await request('graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      operationName: kind === 'book' ? 'BookDetail' : 'UserDetail',
      query: queries[kind],
      variables: { id },
    }),
  });
  if (result?.errors?.length)
    throw new Error('No se pudo consultar el detalle. Intenta nuevamente.');
  if (!result?.data || !(kind in result.data))
    throw new Error('El detalle tiene un formato inválido.');
  return result.data[kind];
}
