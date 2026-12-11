import { describe, it, expect, vi, afterEach } from 'vitest';
import { findCity, getWeather } from './api';

function mockFetchResponse(body: unknown, ok = true) {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok, json: () => Promise.resolve(body) }));
}
afterEach(() => {
  vi.unstubAllGlobals();
});

describe('findCity', () => {
  it('returns the first found city', async () => {
    const paris = {
      id: 1,
      name: 'Paris',
      latitude: 48.85,
      longitude: 2.35,
      country: 'France',
    };
    mockFetchResponse({ results: [paris] });

    await expect(findCity('Paris')).resolves.toEqual(paris);
  });

  it('throws when city is not found', async () => {
    mockFetchResponse({});
    await expect(findCity('qwertyzxc')).rejects.toThrow('City not found');
  });

  it('throws when server error', async () => {
    mockFetchResponse({}, false);
    await expect(findCity('Paris')).rejects.toThrow(
      'Weather service is unavailable. Please try again later.',
    );
  });

  it('throws when no internet connection', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    await expect(findCity('Paris')).rejects.toThrow(
      'No internet connection. Please check your network.',
    );
  });

  it('rethrows abort error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new DOMException('Aborted', 'AbortError')));
    await expect(findCity('Paris')).rejects.toThrow('Aborted');
  });
});

describe('getWeather', () => {
  it('returns weather in app shape', async () => {
    mockFetchResponse({ current: { temperature_2m: 12, weather_code: 3 } });

    await expect(getWeather(48.85, 2.35)).resolves.toEqual({
      tempC: 12,
      code: 3,
      fetchedAt: expect.any(Number),
    });
  });

  it('throws when server error', async () => {
    mockFetchResponse({}, false);
    await expect(getWeather(48.85, 2.35)).rejects.toThrow(
      'Weather service is unavailable. Please try again later.',
    );
  });
});
