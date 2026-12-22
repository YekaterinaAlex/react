import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RouterContextProvider } from 'react-router';
import { catalogLoader } from '../../loaders/catalogLoader';
import type { CharactersResponse } from '../../types/Character';

let fetchMock: ReturnType<typeof vi.fn>;

const mockCharacterResponse: CharactersResponse = {
  info: {
    count: 1,
    pages: 1,
    next: null,
    prev: null,
  },
  results: [
    {
      id: 1,
      name: 'Morty Smith',
      status: 'Alive',
      species: 'Human',
      type: '',
      gender: 'Male',
      origin: { name: 'Earth', url: '' },
      location: { name: 'Earth', url: '' },
      image: '',
      episode: [],
    },
  ],
};

beforeEach(() => {
  fetchMock = vi.fn();
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('catalogLoader URL validation', () => {
  it.each(['/', '/?page=0', '/?page=-2', '/?page=abc', '/?page=2.5'])(
    'redirects invalid URL %s to page 1',
    async (path) => {
      const request = new Request(new URL(path, 'http://localhost'));

      const result = await catalogLoader({
        request,
        params: {},
        context: new RouterContextProvider(),
        url: new URL(request.url),
        pattern: '/',
      });

      expect(result).toBeInstanceOf(Response);

      if (!(result instanceof Response)) {
        throw new Error('Expected a redirect response');
      }

      expect(result.status).toBe(302);
      expect(result.headers.get('Location')).toBe('/?page=1');
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );
});

describe('catalogLoader URL preservation', () => {
  it.each([
    ['/?page=0&search=morty', '/?page=1&search=morty'],
    ['/character/5?page=abc&search=rick', '/character/5?page=1&search=rick'],
    ['/?search=rick', '/?search=rick&page=1'],
  ])('redirects %s to %s', async (path, expected) => {
    const request = new Request(new URL(path, 'http://localhost'));

    const result = await catalogLoader({
      request,
      params: {},
      context: new RouterContextProvider(),
      url: new URL(request.url),
      pattern: '/',
    });

    expect(result).toBeInstanceOf(Response);

    if (!(result instanceof Response)) {
      throw new Error('Expected a redirect response');
    }

    expect(result.status).toBe(302);
    expect(result.headers.get('Location')).toBe(expected);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe('catalogLoader successful loading', () => {
  it('returns character data when page is valid', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(mockCharacterResponse)));

    const request = new Request('http://localhost/?page=1');

    const result = await catalogLoader({
      request,
      params: {},
      context: new RouterContextProvider(),
      url: new URL(request.url),
      pattern: '/',
    });

    expect(result).toEqual({
      status: 'success',
      data: mockCharacterResponse,
    });
  });

  it('passes page, search and abort signal to the API', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(mockCharacterResponse)));

    const request = new Request('http://localhost/?page=2&search=morty');

    const result = await catalogLoader({
      request,
      params: {},
      context: new RouterContextProvider(),
      url: new URL(request.url),
      pattern: '/',
    });

    expect(result).toEqual({
      status: 'success',
      data: mockCharacterResponse,
    });

    expect(fetchMock).toHaveBeenCalledWith(
      new URL('https://rickandmortyapi.com/api/character?page=2&name=morty'),
      { signal: request.signal },
    );
  });
});

describe('catalogLoader out-of-range handling', () => {
  it('redirects to the last available page', async () => {
    fetchMock
      .mockResolvedValueOnce(new Response(null, { status: 404 }))
      .mockResolvedValueOnce(new Response(JSON.stringify(mockCharacterResponse)));

    const request = new Request('http://localhost/?page=8&search=morty');

    const result = await catalogLoader({
      request,
      params: {},
      context: new RouterContextProvider(),
      url: new URL(request.url),
      pattern: '/',
    });

    expect(result).toBeInstanceOf(Response);

    if (!(result instanceof Response)) {
      throw new Error('Expected a redirect response');
    }

    expect(result.status).toBe(302);
    expect(result.headers.get('Location')).toBe('/?page=1&search=morty');

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});

describe('catalogLoader out-of-range handling', () => {
  it('redirects to the last available page', async () => {
    const response = {
      ...mockCharacterResponse,
      info: {
        ...mockCharacterResponse.info,
        pages: 3,
      },
    };

    fetchMock
      .mockResolvedValueOnce(new Response(null, { status: 404 }))
      .mockResolvedValueOnce(new Response(JSON.stringify(response)));

    const request = new Request('http://localhost/?page=8&search=morty');

    const result = await catalogLoader({
      request,
      params: {},
      context: new RouterContextProvider(),
      url: new URL(request.url),
      pattern: '/',
    });

    if (!(result instanceof Response)) {
      throw new Error('Expected a redirect response');
    }

    expect(result.status).toBe(302);
    expect(result.headers.get('Location')).toBe('/?page=3&search=morty');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});

describe('catalogLoader empty result handling', () => {
  it('returns empty when no characters are found', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 404 }));

    const request = new Request('http://localhost/?page=1&search=unknown');

    const result = await catalogLoader({
      request,
      params: {},
      context: new RouterContextProvider(),
      url: new URL(request.url),
      pattern: '/',
    });

    expect(result).toEqual({ status: 'empty' });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('redirects to page 1 when page 2 is empty', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 404 }));

    const request = new Request('http://localhost/?page=2&search=unknown');

    const result = await catalogLoader({
      request,
      params: {},
      context: new RouterContextProvider(),
      url: new URL(request.url),
      pattern: '/',
    });

    if (!(result instanceof Response)) {
      throw new Error('Expected a redirect response');
    }

    expect(result.status).toBe(302);
    expect(result.headers.get('Location')).toBe('/?page=1&search=unknown');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
