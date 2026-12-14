import type { CachedWeather, GeoResult, Units } from '../types';
import { WeatherCard } from './WeatherCard';

type SearchResultsProps = {
  loading: boolean;
  error: string;
  place: GeoResult | null;
  weather: CachedWeather | null;
  units: Units | undefined;
  onSave: () => void;
};

export function SearchResults({
  loading,
  error,
  place,
  weather,
  units,
  onSave,
}: SearchResultsProps) {
  return (
    <>
      {loading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}
      {place && weather && units && (
        <>
          <WeatherCard place={place} weather={weather} units={units} />
          <button type="button" onClick={onSave}>
            Save
          </button>
        </>
      )}
    </>
  );
}
