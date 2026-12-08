import './App.css';
import { SearchBar } from './components/SearchBar';

import { useWeatherSearch } from './hooks/useWeatherSearch';

export function App() {
  const { place, weather, loading, error, search } = useWeatherSearch();

  return (
    <>
      <header>
        <h1>Weather Dashboard</h1>
      </header>
      <main>
        <section aria-label="Search">
          <SearchBar onSearch={search} isLoading={loading} />
        </section>
        <section aria-label="Results">
          {loading && <p>Loading...</p>}
          {error && <p role="alert">{error}</p>}
          {place && weather && (
            <p>
              {place.name}: {weather.tempC} °C
            </p>
          )}
        </section>
      </main>
    </>
  );
}
