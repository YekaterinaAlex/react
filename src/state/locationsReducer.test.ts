import type { CachedWeather, SavedLocation } from '../types';
import { locationsReducer } from './locationsReducer';

const paris: SavedLocation = {
  id: '1',
  name: 'Paris',
  latitude: 48.85,
  longitude: 2.35,
  units: 'metric',
  status: 'idle',
};

const weather: CachedWeather = { tempC: 12, code: 3, fetchedAt: 1000 };

describe('locationsReducer', () => {
  it('adds a location', () => {
    const result = locationsReducer([], { type: 'add', location: paris });
    expect(result).toEqual([paris]);
  });

  it('removes a location', () => {
    const result = locationsReducer([paris], {
      type: 'remove',
      id: paris.id,
    });
    expect(result).toEqual([]);
  });

  it('adds a loading  status on refetch_started', () => {
    const result = locationsReducer([paris], {
      type: 'refetch_started',
      id: paris.id,
    });
    expect(result[0].status).toBe('loading');
  });

  it('adds a success status on refetch_success', () => {
    const result = locationsReducer([paris], {
      type: 'refetch_success',
      id: paris.id,
      weather,
    });
    expect(result[0].status).toBe('success');
    expect(result[0].weather).toEqual({ tempC: 12, code: 3, fetchedAt: 1000 });
    expect(result[0].error).toBeUndefined();
  });
});

describe('locationsReducer', () => {
  it('saves error on refetch_error', () => {
    const result = locationsReducer([paris], {
      type: 'refetch_error',
      id: paris.id,
      error: 'Network error',
    });
    expect(result[0].status).toBe('error');
  });

  it('changes only the matching location', () => {
    const london: SavedLocation = { ...paris, id: '2', name: 'London' };
    const result = locationsReducer([paris, london], {
      type: 'refetch_started',
      id: paris.id,
    });
    expect(result[1]).toEqual(london);
  });

  it('does not add a duplicate', () => {
    const state = [paris];
    const result = locationsReducer(state, { type: 'add', location: paris });
    expect(result).toBe(state);
  });
});
