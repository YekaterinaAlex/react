import './App.css';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ErrorTrigger } from './components/ErrorTrigger';
import { SavedLocations } from './components/SavedLocations';
import { SearchBar } from './components/SearchBar';
import { SearchResults } from './components/SearchResults';
import { useSavedLocations } from './hooks/useSavedLocations';
import { useWeatherSearch } from './hooks/useWeatherSearch';

export function App() {
  const { query, place, weather, loading, error, search } = useWeatherSearch();
  const { locations, add, remove, refresh, isRefreshing } = useSavedLocations();
  function handleSave() {
    if (!place || !weather || !query) return;
    add({
      id: String(place.id),
      name: place.name,
      latitude: place.latitude,
      longitude: place.longitude,
      units: query.units,
      weather: weather,
      status: 'success',
    });
  }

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
          <ErrorBoundary>
            <SearchResults
              loading={loading}
              error={error}
              place={place}
              weather={weather}
              units={query?.units}
              onSave={handleSave}
            />
            <ErrorTrigger />
          </ErrorBoundary>
        </section>
        <section aria-label="Saved locations">
          <SavedLocations
            locations={locations}
            onRemove={remove}
            onRefresh={refresh}
            isRefreshing={isRefreshing}
          />
        </section>
      </main>
    </>
  );
}
