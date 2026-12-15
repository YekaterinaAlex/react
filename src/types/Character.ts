type Status = 'Alive' | 'Dead' | 'unknown';

type Gender = 'Female' | 'Male' | 'Genderless' | 'unknown';

type Location = {
  name: string;
  url: string;
};

export type Character = {
  id: number;
  name: string;
  status: Status;
  species: string;
  type: string;
  gender: Gender;
  origin: Location;
  location: Location;
  image: string;
  episode: string[];
};

type PaginationInfo = {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
};

export type CharactersResponse = {
  info: PaginationInfo;
  results: Character[];
};

export type CharactersResult =
  | {
      status: 'success';
      data: CharactersResponse;
    }
  | {
      status: 'empty';
    }
  | {
      status: 'out-of-range';
      requestedPage: number;
      totalPages: number;
    };
