import {
  Outlet,
  redirect,
  useLoaderData,
  useMatch,
  useSearchParams,
  type LoaderFunctionArgs,
} from 'react-router';
import { CharacterList } from '../components/CharacterList';
import { getCharacters } from '../api/characters';
import './CatalogPage.css';
import { Pagination } from '../components/Pagination';
import { SearchForm } from '../components/SearchForm';

export async function catalogLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get('page'));
  if (!Number.isInteger(page) || page <= 0) {
    url.searchParams.set('page', '1');
    return redirect(url.pathname + url.search);
  }
  const search = url.searchParams.get('search') ?? '';

  const result = await getCharacters(page, search, request.signal);
  if (result.status === 'out-of-range') {
    url.searchParams.set('page', String(result.totalPages));

    return redirect(url.pathname + url.search);
  }
  if (result.status === 'empty' && page > 1) {
    url.searchParams.set('page', '1');
    return redirect(url.pathname + url.search);
  }
  return result;
}

export default function CatalogPage() {
  const data = useLoaderData<typeof catalogLoader>();
  const [searchParams] = useSearchParams();
  const currentPage = Number(searchParams.get('page'));
  const isDetailsOpen = useMatch('/character/:id') !== null;

  return (
    <section className="catalog-page">
      <h1 className="catalog-title">Character Catalog</h1>

      <SearchForm />

      <div className={`catalog-layout ${isDetailsOpen ? 'with-details' : ''}`}>
        <div className="catalog-list-panel">
          {data.status === 'success' && (
            <>
              <CharacterList characters={data.data.results} />
              <Pagination currentPage={currentPage} totalPages={data.data.info.pages} />
            </>
          )}

          {data.status === 'empty' && <p className="catalog-message">No characters found.</p>}
        </div>

        {isDetailsOpen && (
          <div className="catalog-details-panel">
            <Outlet />
          </div>
        )}
      </div>
    </section>
  );
}
