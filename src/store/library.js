import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getBooks, getUsers, getDetail } from '../api/library';

export const loadResource = createAsyncThunk('library/load', async ({ kind, id }) => {
  if (kind === 'books') return getBooks();
  if (kind === 'users') return getUsers();
  return getDetail(kind, id);
});
export const resourceKey = ({ kind, id }) => (id ? kind + ':' + id : kind);
const slice = createSlice({
  name: 'library',
  initialState: { resources: {}, genre: 'Todos', query: '' },
  reducers: {
    setGenre(state, action) {
      state.genre = action.payload;
    },
    setQuery(state, action) {
      state.query = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(loadResource.pending, (state, action) => {
        state.resources[resourceKey(action.meta.arg)] = {
          status: 'loading',
          data: null,
          error: null,
          requestId: action.meta.requestId,
        };
      })
      .addCase(loadResource.fulfilled, (state, action) => {
        const item = state.resources[resourceKey(action.meta.arg)];
        if (item?.requestId === action.meta.requestId) {
          item.status = 'success';
          item.data = action.payload;
        }
      })
      .addCase(loadResource.rejected, (state, action) => {
        const item = state.resources[resourceKey(action.meta.arg)];
        if (item?.requestId === action.meta.requestId) {
          item.status = 'error';
          item.error = action.error.message;
        }
      });
  },
});
export const { setGenre, setQuery } = slice.actions;
export const makeStore = () => configureStore({ reducer: { library: slice.reducer } });
export function filterBooks(books, genre, query) {
  const counts = {};
  const text = query.trim().toLowerCase();
  return books.filter((book) => {
    if (genre !== 'Todos' && book.genre !== genre) return false;
    if (![book.title, book.author, book.isbn].join(' ').toLowerCase().includes(text)) return false;
    counts[book.genre] = (counts[book.genre] || 0) + 1;
    return counts[book.genre] <= 10;
  });
}
