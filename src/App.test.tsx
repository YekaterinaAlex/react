import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { findCity, getWeather } from './api';

vi.mock('./api');

const paris = {
  id: 1,
  name: 'Paris',
  latitude: 48.85,
  longitude: 2.35,
  country: 'France',
};
const weather = { tempC: 12, code: 3, fetchedAt: 1000 };

describe('App', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    localStorage.clear();
  });

  it('searches a city and shows its weather', async () => {
    vi.mocked(findCity).mockResolvedValue(paris);
    vi.mocked(getWeather).mockResolvedValue(weather);
    render(<App />);

    await userEvent.type(screen.getByRole('textbox', { name: 'City' }), 'Paris');
    await userEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByText('12°C')).toBeInTheDocument();
  });

  it('shows an error when city is not found', async () => {
    vi.mocked(findCity).mockRejectedValue(new Error('City not found'));
    vi.mocked(getWeather).mockResolvedValue(weather);
    render(<App />);

    await userEvent.type(screen.getByRole('textbox', { name: 'City' }), 'Rrrr');
    await userEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByText('City not found')).toBeInTheDocument();
  });

  it('saves the city to the list', async () => {
    vi.mocked(findCity).mockResolvedValue(paris);
    vi.mocked(getWeather).mockResolvedValue(weather);

    render(<App />);

    await userEvent.type(screen.getByRole('textbox', { name: 'City' }), 'Paris');
    await userEvent.click(screen.getByRole('button', { name: 'Search' }));

    await userEvent.click(await screen.findByRole('button', { name: 'Save' }));

    expect(screen.queryByText('No saved locations yet')).not.toBeInTheDocument();
  });
});
