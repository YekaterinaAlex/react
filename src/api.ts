import type { CachedWeather, ForecastResponse, GeoResponse, GeoResult } from './types';

export async function findCity(name: string, signal?: AbortSignal): Promise<GeoResult> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    name,
  )}&count=1`;
  let response: Response;
  try {
    response = await fetch(url, { signal });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    throw new Error('No internet connection. Please check your network.', {
      cause: err,
    });
  }
  if (!response.ok) {
    throw new Error(`Weather service is unavailable. Please try again later.`);
  }
  const data: GeoResponse = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error('City not found');
  }
  return data.results[0];
}

export async function getWeather(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<CachedWeather> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`;
  let response: Response;
  try {
    response = await fetch(url, { signal });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    throw new Error('No internet connection. Please check your network.', {
      cause: err,
    });
  }
  if (!response.ok) {
    throw new Error(`Weather service is unavailable. Please try again later.`);
  }
  const data: ForecastResponse = await response.json();
  return {
    tempC: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
}
