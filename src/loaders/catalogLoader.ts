import { redirect, type LoaderFunctionArgs } from 'react-router';
import { getCharacters } from '../api/characters';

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
