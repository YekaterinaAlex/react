import type { Page, Route } from '@playwright/test';
import type { Character } from '../src/types/Character';

function createCharacter(id: number, name: string): Character {
  return {
    id,
    name,
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'unknown',
    origin: { name: 'Earth', url: '' },
    location: { name: 'Earth', url: '' },
    image: '',
    episode: [],
  };
}

const characters = [
  createCharacter(1, 'Rick Sanchez'),
  createCharacter(2, 'Morty Smith'),
  createCharacter(3, 'Summer Smith'),
  createCharacter(4, 'Beth Smith'),
];

function filterCharacters(search: string): Character[] {
  return characters.filter((character) =>
    character.name.toLowerCase().includes(search.toLowerCase()),
  );
}

async function handleCharacterDetails(route: Route, url: URL) {
  const id = Number(url.pathname.split('/').at(-1));

  const character = characters.find((item) => item.id === id);

  await route.fulfill({
    status: character ? 200 : 404,
    json: character ?? { error: 'Character not found' },
  });
}

export async function mockApi(page: Page) {
  await page.route(/^https:\/\/rickandmortyapi\.com\/api\/character(?:[/?]|$)/u, async (route) => {
    const url = new URL(route.request().url());

    if (url.pathname.startsWith('/api/character/')) {
      await handleCharacterDetails(route, url);
      return;
    }

    const pageNumber = Number(url.searchParams.get('page') ?? '1');
    const search = url.searchParams.get('name') ?? '';
    const filtered = filterCharacters(search);

    const pageSize = 2;
    const totalPages = Math.ceil(filtered.length / pageSize);
    const start = (pageNumber - 1) * pageSize;
    const results = filtered.slice(start, start + pageSize);

    if (results.length === 0) {
      await route.fulfill({
        status: 404,
        json: { error: 'There is nothing here' },
      });

      return;
    }

    const response = {
      info: {
        count: filtered.length,
        pages: totalPages,
        next: null,
        prev: null,
      },
      results,
    };

    await route.fulfill({
      status: 200,
      json: response,
    });
  });
}
