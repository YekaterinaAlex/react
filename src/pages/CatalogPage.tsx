import { Outlet, redirect, useLoaderData, type LoaderFunctionArgs } from 'react-router';
import { CharacterList } from '../components/CharacterList';
import { getCharacters } from '../api/characters';
import './CatalogPage.css';

export async function catalogLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get('page'));
  if (!Number.isInteger(page) || page <= 0) {
    url.searchParams.set('page', '1');
    return redirect(url.pathname + url.search);
  }
  const search = url.searchParams.get('search') ?? '';

  return await getCharacters(page, search, request.signal);
}

export default function CatalogPage() {
  const data = useLoaderData<typeof catalogLoader>();

  return (
    <main className="catalog-page">
      <h1 className="catalog-title">Character Catalog</h1>

      {data.status === 'success' && <CharacterList characters={data.data.results} />}
      {data.status === 'empty' && <p className="catalog-message">No characters found.</p>}
      {data.status === 'out-of-range' && <p>Page {data.requestedPage} does not exist.</p>}
      <Outlet />
    </main>
  );
}
