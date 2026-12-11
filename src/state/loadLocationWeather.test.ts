import { describe, it, expect, vi, beforeEach } from 'vitest';
import { loadLocationWeather } from './loadLocationWeather';
import { getWeather } from '../api';

vi.mock('../api');

const weather = { tempC: 12, code: 3, fetchedAt: 1000 };

describe('loadLocationWeather', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('dispatches refetch_success when weather loads', async () => {
    vi.mocked(getWeather).mockResolvedValue(weather);
    const dispatch = vi.fn();

    await loadLocationWeather('1', 48.85, 2.35, new AbortController().signal, dispatch);

    expect(dispatch).toHaveBeenCalledWith({
      type: 'refetch_success',
      id: '1',
      weather,
    });
  });

  it('dispatches refetch_error when loading fails', async () => {
    vi.mocked(getWeather).mockRejectedValue(new Error('Network error'));
    const dispatch = vi.fn();

    await loadLocationWeather('1', 48.85, 2.35, new AbortController().signal, dispatch);

    expect(dispatch).toHaveBeenCalledWith({
      type: 'refetch_error',
      id: '1',
      error: 'Network error',
    });
  });

  it('does not dispatch when the request is aborted', async () => {
    vi.mocked(getWeather).mockRejectedValue(new DOMException('Aborted', 'AbortError'));
    const dispatch = vi.fn();

    await loadLocationWeather('1', 48.85, 2.35, new AbortController().signal, dispatch);

    expect(dispatch).not.toHaveBeenCalled();
  });
});
