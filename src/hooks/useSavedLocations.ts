import { useReducer } from 'react';
import type { SavedLocation } from '../types';
import { locationsReducer } from '../state/locationsReducer';

export function useSavedLocations() {
  const [locations, dispatch] = useReducer(locationsReducer, []);

  function add(location: SavedLocation) {
    dispatch({ type: 'add', location });
  }

  function remove(id: string) {
    dispatch({ type: 'remove', id });
  }

  return { locations, add, remove };
}
