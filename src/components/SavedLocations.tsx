import type { SavedLocation } from '../types';
import { formatTemp } from '../utils';

type SavedLocationsProps = {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
};

export function SavedLocations({ locations, onRemove }: SavedLocationsProps) {
  if (locations.length === 0) {
    return <p>No saved locations yet</p>;
  }

  return (
    <ul>
      {locations.map((location) => (
        <li key={location.id}>
          {location.name}
          {location.weather && ` — ${formatTemp(location.weather.tempC, location.units)}`}
          <button type="button" onClick={() => onRemove(location.id)}>
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
}
