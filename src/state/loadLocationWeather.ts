import type { Dispatch } from 'react';
import { getWeather } from '../api';
import type { LocationsAction } from './locationsReducer';

export async function loadLocationWeather(
  id: string,
  lat: number,
  lon: number,
  signal: AbortSignal,
  dispatch: Dispatch<LocationsAction>,
) {
  try {
    const weather = await getWeather(lat, lon, signal);
    dispatch({ type: 'refetch_success', id, weather });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return;
    }
    dispatch({
      type: 'refetch_error',
      id,
      error: err instanceof Error ? err.message : 'Something went wrong',
    });
  }
}
