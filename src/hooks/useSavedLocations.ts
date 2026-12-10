import { useReducer } from 'react';
import type { SavedLocation } from '../types';
import { locationsReducer } from '../state/locationsReducer';

import { readFromStorage, useLocalStorage } from './useLocalStorage';
import { useLocationRefresh } from './useLocationRefresh';

const STORAGE_KEY = 'saved-locations';

export function useSavedLocations() {
  const [locations, dispatch] = useReducer(locationsReducer, [], () =>
    readFromStorage<SavedLocation[]>(STORAGE_KEY, []).map((location): SavedLocation =>
      location.status === 'loading' ? { ...location, status: 'idle' } : location,
    ),
  );
  useLocalStorage(STORAGE_KEY, locations);
  const { refresh, cancel, isRefreshing } = useLocationRefresh(locations, dispatch);

  function add(location: SavedLocation) {
    dispatch({ type: 'add', location });
  }

  function remove(id: string) {
    dispatch({ type: 'remove', id });
    cancel(id);
  }

  return { locations, add, remove, refresh, isRefreshing };
}
