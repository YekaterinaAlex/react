import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import type { CachedWeather, GeoResult } from '../types';
import { WeatherCard } from './WeatherCard';

const place: GeoResult = {
  id: 1,
  name: 'Paris',
  latitude: 48.85,
  longitude: 2.35,
  country: 'France',
};
const weather: CachedWeather = { tempC: 12, code: 3, fetchedAt: 1000 };

describe('WeatherCard', () => {
  it('shows name city, country and weather', () => {
    render(<WeatherCard place={place} weather={weather} units="metric" />);

    expect(screen.getByText('Paris')).toBeInTheDocument();
    expect(screen.getByText('France')).toBeInTheDocument();
    expect(screen.getByText('12°C')).toBeInTheDocument();
    expect(screen.getByText(/Overcast/u)).toBeInTheDocument();
  });

  it('shows temperature in Fahrenheit for imperial', () => {
    render(<WeatherCard place={place} weather={weather} units="imperial" />);
    expect(screen.getByText('54°F')).toBeInTheDocument();
  });
});
