import type { GeoResponse, GeoResult } from './types';

export async function findCity(name: string, signal?: AbortSignal): Promise<GeoResult> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    name,
  )}&count=1`;

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  const data: GeoResponse = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error('City not found');
  }
  return data.results[0];
}
