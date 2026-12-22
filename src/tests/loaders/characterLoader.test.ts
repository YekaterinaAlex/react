import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RouterContextProvider, type LoaderFunctionArgs } from 'react-router';
import { characterLoader } from '../../loaders/characterLoader';
import type { Character } from '../../types/Character';

let fetchMock: ReturnType<typeof vi.fn>;

const mockCharacter: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Earth', url: '' },
  image: '',
  episode: [],
};

function createLoaderArgs(id?: string): LoaderFunctionArgs {
  const url = new URL(`/character/${id ?? ''}`, 'http://localhost');

  return {
    request: new Request(url),
    params: id === undefined ? {} : { id },
    context: new RouterContextProvider(),
    url,
    pattern: '/character/:id',
  };
}

beforeEach(() => {
  fetchMock = vi.fn();
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('characterLoader successful loading', () => {
  it('returns character data when ID is valid', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(mockCharacter)));

    const result = await characterLoader(createLoaderArgs('1'));

    expect(result).toEqual(mockCharacter);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('passes character ID and abort signal to the API', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(mockCharacter)));

    const args = createLoaderArgs('1');

    await characterLoader(args);

    expect(fetchMock).toHaveBeenCalledWith(new URL('https://rickandmortyapi.com/api/character/1'), {
      signal: args.request.signal,
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});

describe('characterLoader ID validation', () => {
  it.each([undefined, '', 'abc', '0', '-1', '1.5', '01'])(
    'throws a 404 response for invalid ID: %s',
    async (id) => {
      const result = Promise.resolve().then(() => characterLoader(createLoaderArgs(id)));

      await expect(result).rejects.toMatchObject({
        status: 404,
      });

      expect(fetchMock).not.toHaveBeenCalled();
    },
  );
});

describe('characterLoader error handling', () => {
  it('throws a 404 response when character is not found', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 404 }));

    await expect(characterLoader(createLoaderArgs('999999'))).rejects.toMatchObject({
      status: 404,
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('propagates an error when the API responds with 500', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 500 }));

    await expect(characterLoader(createLoaderArgs('1'))).rejects.toBeInstanceOf(Error);

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('propagates a network error', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(characterLoader(createLoaderArgs('1'))).rejects.toThrow('Failed to fetch');

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
