import { useEffect, useReducer, useState } from 'react';
import type { SavedLocation } from '../types';
import { locationsReducer } from '../state/locationsReducer';
import { loadLocationWeather } from '../state/loadLocationWeather';

export function useSavedLocations() {
  const [locations, dispatch] = useReducer(locationsReducer, []);
  const [refreshingId, setRefreshingId] = useState<string | null>(null);

  function add(location: SavedLocation) {
    dispatch({ type: 'add', location });
  }

  function remove(id: string) {
    dispatch({ type: 'remove', id });
    if (id === refreshingId) setRefreshingId(null);
  }

  function refresh(id: string) {
    dispatch({ type: 'refetch_started', id });
    setRefreshingId(id);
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
  }, [refreshingId, latitude, longitude]);

  return {
    locations,
    add,
    remove,
    refresh,
    isRefreshing: refreshingId !== null,
  };
}
