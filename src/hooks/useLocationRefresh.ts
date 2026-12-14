import { useEffect, useState, type Dispatch } from 'react';
import type { SavedLocation } from '../types';
import type { LocationsAction } from '../state/locationsReducer';
import { loadLocationWeather } from '../state/loadLocationWeather';

export function useLocationRefresh(
  locations: SavedLocation[],
  dispatch: Dispatch<LocationsAction>,
) {
  const [refreshingId, setRefreshingId] = useState<string | null>(null);

  function refresh(id: string) {
    dispatch({ type: 'refetch_started', id });
    setRefreshingId(id);
  }

  function cancel(id: string) {
    if (id === refreshingId) setRefreshingId(null);
  }

  const target = locations.find((l) => l.id === refreshingId);
  const latitude = target?.latitude;
  const longitude = target?.longitude;

  useEffect(() => {
    if (refreshingId === null || latitude === undefined || longitude === undefined) {
      return;
    }
    const controller = new AbortController();

    loadLocationWeather(refreshingId, latitude, longitude, controller.signal, dispatch).finally(
      () => {
        if (!controller.signal.aborted) setRefreshingId(null);
      },
    );

    return () => {
      controller.abort();
    };
  }, [refreshingId, latitude, longitude, dispatch]);

  return { refresh, cancel, isRefreshing: refreshingId !== null };
}
