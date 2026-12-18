import type { Character, CharactersResponse, CharactersResult } from '../types/Character';

export async function getCharacters(
  page: number,
  search: string,
  signal: AbortSignal,
): Promise<CharactersResult> {
  const url = new URL('https://rickandmortyapi.com/api/character');
  url.searchParams.set('page', String(page));
  if (search) {
    url.searchParams.set('name', search);
  }
  const response = await fetch(url, { signal: signal });

  if (response.status === 404) {
    if (page === 1) {
      return {
        status: 'empty',
      };
    }
    const firstPageResult = await getCharacters(1, search, signal);
    if (firstPageResult.status === 'empty') {
      return firstPageResult;
    }
    if (firstPageResult.status === 'success') {
      const totalPages = firstPageResult.data.info.pages;

      if (page > totalPages) {
        return {
          status: 'out-of-range',
          requestedPage: page,
          totalPages: totalPages,
        };
      }
    }
  }
  if (!response.ok) {
    throw new Error('Failed to load data');
  }
  const result = (await response.json()) as CharactersResponse;
  return { status: 'success', data: result };
}

export async function getCharacterById(id: string, signal: AbortSignal): Promise<Character> {
  const url = new URL(`https://rickandmortyapi.com/api/character/${id}`);

  const response = await fetch(url, { signal: signal });
  if (response.status === 404) {
    throw new Response('Character not found', {
      status: 404,
    });
  }

  if (!response.ok) {
    throw new Error('Failed to load data');
  }
  const result = (await response.json()) as Character;

  return result;
}
