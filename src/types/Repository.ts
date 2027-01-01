export type Owner = {
  login: string;
  avatar_url: string;
};

export type Repository = {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  owner: Owner;
};

export type RepositoriesResponse = {
  total_count: number;
  incomplete_results: boolean;
  items: Repository[];
};

export type SearchRepositoriesArgs = {
  search: string;
  page: number;
  perPage: number;
};
