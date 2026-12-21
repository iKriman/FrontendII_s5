import { http, graphql, HttpResponse } from 'msw';
import { catalogue, genres, users, bookDetail, userDetail } from './data';

export const handlers = [
  http.get('*/api/books', () => HttpResponse.json({ books: catalogue(), genres })),
  http.get('*/api/users', () => HttpResponse.json(users)),
  graphql.query('BookDetail', ({ variables }) =>
    HttpResponse.json({ data: { book: bookDetail(variables.id) } }),
  ),
  graphql.query('UserDetail', ({ variables }) =>
    HttpResponse.json({ data: { user: userDetail(variables.id) } }),
  ),
];
