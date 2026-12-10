import { describeWeather, formatTemp, toFahrenheit, weatherIcon } from './utils';
import { describe, it, expect } from 'vitest';

describe('describeWeather', () => {
  it('returns correct weather description', () => {
    const result = describeWeather(45);
    expect(result).toBe('Fog');
  });

  it('returns Unknown for an unknown code', () => {
    const result = describeWeather(9999);
    expect(result).toBe('Unknown');
  });
});

describe('toFahrenheit', () => {
  it('converts Celsius to Fahrenheit', () => {
    expect(toFahrenheit(0)).toBe(32);
  });
  it('rounds the value', () => {
    expect(toFahrenheit(7.9)).toBe(46);
  });
});

describe('weatherIcon', () => {
  it('returns correct weather icon', () => {
    const result = weatherIcon(97);
    expect(result).toBe('⛈️');
  });

  it('returns Unknown for an unknown weather icon', () => {
    const result = weatherIcon(9999);
    expect(result).toBe('Unknown');
  });
});

describe('formatTemp', () => {
  it('returns correct value and symbol', () => {
    const result = formatTemp(7.9, 'metric');
    expect(result).toBe('8°C');
  });

  it('formats Celsius to Fahrenheit', () => {
    const result = formatTemp(7.9, 'imperial');
    expect(result).toBe('46°F');
  });
});
