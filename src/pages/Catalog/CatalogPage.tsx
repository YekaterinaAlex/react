import { Outlet, useLoaderData, useSearchParams } from 'react-router';
import { CharacterList } from '../../components/CharacterList';

import './CatalogPage.css';
import { Pagination } from '../../components/Pagination/Pagination';
import { SearchForm } from '../../components/SearchForm/SearchForm';
import { LoadingSpinner } from '../../components/LoadingSpinner/LoadingSpinner';
import type { catalogLoader } from '../../loaders/catalogLoader';
import { useCatalogNavigation } from '../../hooks/useCatalogNavigation';

export default function CatalogPage() {
  const data = useLoaderData<typeof catalogLoader>();
  const [searchParams] = useSearchParams();
  const currentPage = Number(searchParams.get('page'));
  const { isCatalogLoading, isDetailsLoading, showDetailsPanel } = useCatalogNavigation();
  return (
    <section className="catalog-page">
      <h1 className="catalog-title">Character Catalog</h1>

      <SearchForm />

      <div className={`catalog-layout ${showDetailsPanel ? 'with-details' : ''}`}>
        <div className="catalog-list-panel">
          {isCatalogLoading && <LoadingSpinner message="Loading characters..." />}
          {data.status === 'success' && (
            <>
              <CharacterList characters={data.data.results} />
              <Pagination currentPage={currentPage} totalPages={data.data.info.pages} />
            </>
          )}

          {data.status === 'empty' && <p className="catalog-message">No characters found.</p>}
        </div>

        {showDetailsPanel && (
          <div className="catalog-details-panel">
            {isDetailsLoading ? <LoadingSpinner message="Loading details..." /> : <Outlet />}
          </div>
        )}
      </div>
    </section>
  );
}
