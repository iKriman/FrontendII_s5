import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadResource, resourceKey } from './library';
const initial = { status: 'loading', data: null, error: null };
export function useResource(kind, id) {
  const dispatch = useDispatch();
  const state = useSelector(
    (store) => store.library.resources[resourceKey({ kind, id })] || initial,
  );
  useEffect(() => {
    dispatch(loadResource({ kind, id }));
  }, [dispatch, kind, id]);
  return { ...state, retry: () => dispatch(loadResource({ kind, id })) };
}
