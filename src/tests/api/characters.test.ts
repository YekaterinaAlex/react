import type { Character, CharactersResponse } from '../../types/character';

import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { getCharacterById, getCharacters } from '../../api/characters';

const mockCharacter: Character = {
  id: 1,
  name: 'Morty Smith',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Story Train', url: '' },
  location: { name: 'Story Train', url: '' },
  image: '',
  episode: [
    'https://rickandmortyapi.com/api/episode/1',
    'https://rickandmortyapi.com/api/episode/2',
  ],
};

const mockCharacterResponse: CharactersResponse = {
  info: {
    count: 1,
    pages: 1,
    next: null,
    prev: null,
  },
  results: [mockCharacter],
};

let fetchMock: ReturnType<typeof vi.fn>;
let controller: AbortController;

beforeEach(() => {
  fetchMock = vi.fn();
  controller = new AbortController();

  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('getCharacters', () => {
  it(' returns characters on successful request', async () => {
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify(mockCharacterResponse), { status: 200 }),
    );

    const result = await getCharacters(1, '', controller.signal);
    expect(result).toEqual({
      status: 'success',
      data: mockCharacterResponse,
    });
  });

  it('sends correct querry parameters and abort signal', async () => {
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify(mockCharacterResponse), { status: 200 }),
    );

    await getCharacters(2, 'morty', controller.signal);
    expect(fetchMock).toHaveBeenCalledWith(
      new URL('https://rickandmortyapi.com/api/character?page=2&name=morty'),
      { signal: controller.signal },
    );
  });

  it('returns empty when the first page responds with 404', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 404 }));

    const result = await getCharacters(1, 'aaa', controller.signal);
    expect(result).toEqual({
      status: 'empty',
    });
  });

  it('returns out-of-range when requested page exceeds total pages', async () => {
    fetchMock
      .mockResolvedValueOnce(new Response(null, { status: 404 }))
      .mockResolvedValueOnce(new Response(JSON.stringify(mockCharacterResponse), { status: 200 }));

    const result = await getCharacters(8, '', controller.signal);
    expect(result).toEqual({
      status: 'out-of-range',
      requestedPage: 8,
      totalPages: 1,
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});

describe('getCharacters Error Handling', () => {
  it('throws an error when the server responds with 500', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 500 }));
    await expect(getCharacters(1, '', controller.signal)).rejects.toThrow('Failed to load data');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('propagates network errors', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(getCharacters(1, '', controller.signal)).rejects.toThrow('Failed to fetch');
  });
});

describe('geCharacterByID', () => {
  it('returns character on successful request', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(mockCharacter)));
    const result = await getCharacterById('1', controller.signal);
    expect(result).toEqual(mockCharacter);
    expect(fetchMock).toHaveBeenCalledWith(new URL('https://rickandmortyapi.com/api/character/1'), {
      signal: controller.signal,
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('throws a 404 response when character is not found', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 404 }));

    await expect(getCharacterById('999999', controller.signal)).rejects.toMatchObject({
      status: 404,
    });
  });
});
