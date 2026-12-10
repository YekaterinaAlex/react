import { useState, type SubmitEvent } from 'react';
import { UnitsSelector } from './UnitsSelector';
import type { Units } from '../types';

type SearchBarProps = {
  onSearch: (city: string, units: Units) => void;
  isLoading: boolean;
};

export function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');
  const [error, setError] = useState('');

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = city.trim();

    if (trimmed === '') {
      setError('Enter a city name');
      return;
    }

    setError('');
    onSearch(trimmed, units);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        City
        <input
          type="text"
          value={city}
          onChange={(event) => {
            setCity(event.target.value);
            setError('');
          }}
        />
      </label>
      {error && <p role="alert">{error}</p>}
      <UnitsSelector value={units} onChange={setUnits} />
      <button type="submit" disabled={isLoading}>
        Search
      </button>
    </form>
  );
}
