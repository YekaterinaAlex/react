import type { SavedLocation } from '../types';
import { formatTemp } from '../utils';

type SavedLocationsProps = {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefresh: (id: string) => void;
  isRefreshing: boolean;
};

export function SavedLocations({
  locations,
  onRemove,
  onRefresh,
  isRefreshing,
}: SavedLocationsProps) {
  if (locations.length === 0) {
    return <p>No saved locations yet</p>;
  }

  return (
    <ul>
      {locations.map((location) => (
        <li key={location.id}>
          {location.name}
          {location.weather && ` — ${formatTemp(location.weather.tempC, location.units)}`}
          {location.status === 'loading' && ' Updating...'}
          {location.status === 'error' && <span role="alert"> {location.error}</span>}
          <button type="button" onClick={() => onRemove(location.id)}>
            Remove
          </button>
          <button type="button" onClick={() => onRefresh(location.id)} disabled={isRefreshing}>
            Refresh
          </button>
        </li>
      ))}
    </ul>
  );
}
