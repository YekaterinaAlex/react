export interface GeoResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
}

export interface GeoResponse {
  results?: GeoResult[];
}

export interface ForecastResponse {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
}

export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface CachedWeather {
  tempC: number;
  code: number;
  fetchedAt: number;
}

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: CachedWeather;
  status: Status;
  error?: string;
}
