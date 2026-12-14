import type { CachedWeather, SavedLocation } from '../types';

export type LocationsAction =
  | { type: 'add'; location: SavedLocation }
  | { type: 'remove'; id: string }
  | { type: 'refetch_started'; id: string }
  | { type: 'refetch_success'; id: string; weather: CachedWeather }
  | { type: 'refetch_error'; id: string; error: string };

export function locationsReducer(state: SavedLocation[], action: LocationsAction): SavedLocation[] {
  switch (action.type) {
    case 'add':
      if (state.some((location) => location.id === action.location.id)) {
        return state;
      }
      return [...state, action.location];
    case 'remove':
      return state.filter((location) => location.id !== action.id);
    case 'refetch_started':
      return state.map((location) =>
        location.id === action.id ? { ...location, status: 'loading', error: undefined } : location,
      );
    case 'refetch_success':
      return state.map((location) =>
        location.id === action.id
          ? {
              ...location,
              weather: action.weather,
              status: 'success',
              error: undefined,
            }
          : location,
      );
    case 'refetch_error':
      return state.map((location) =>
        location.id === action.id
          ? { ...location, error: action.error, status: 'error' }
          : location,
      );
    default:
      return state;
  }
}
