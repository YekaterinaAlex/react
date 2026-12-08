import { useEffect, useState } from 'react';
import type { CachedWeather, GeoResult, Units } from '../types';
import { findCity, getWeather } from '../api';

export function useWeatherSearch() {
  const [query, setQuery] = useState<{ city: string; units: Units } | null>(null);
  const [place, setPlace] = useState<GeoResult | null>(null);
  const [weather, setWeather] = useState<CachedWeather | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function search(city: string, units: Units) {
    setQuery({ city: city, units: units });
    setLoading(true);
    setError('');
    setPlace(null);
    setWeather(null);
  }
  useEffect(() => {
    if (query === null) return;
    const city = query.city;
    const controller = new AbortController();

    async function load() {
      try {
        const foundCity = await findCity(city, controller.signal);
        const readyWeather = await getWeather(
          foundCity.latitude,
          foundCity.longitude,
          controller.signal,
        );
        setPlace(foundCity);
        setWeather(readyWeather);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        if (err instanceof TypeError) {
          setError('No internet connection. Please check your network.');
          return;
        }
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => {
      controller.abort();
    };
  }, [query]);

  return { query, place, weather, loading, error, search };
}
