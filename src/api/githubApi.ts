import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { RepositoriesResponse, Repository, SearchRepositoriesArgs } from '../types/Repository';

export const githubApi = createApi({
  reducerPath: 'githubApi',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.github.com',
  }),

  endpoints: (builder) => ({
    searchRepositories: builder.query<RepositoriesResponse, SearchRepositoriesArgs>({
      query: ({ search, page, perPage }) => ({
        url: '/search/repositories',
        params: {
          q: search,
          page: page,
          per_page: perPage,
        },
      }),
    }),

    getRepositoryByName: builder.query<Repository, { owner: string; repo: string }>({
      query: ({ owner, repo }) => `/repos/${owner}/${repo}`,
    }),
  }),
});

export const { useSearchRepositoriesQuery, useGetRepositoryByNameQuery } = githubApi;
