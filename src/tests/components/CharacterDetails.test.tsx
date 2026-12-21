import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';

import CharacterDetails, {
  CharacterDetailsErrorBoundary,
} from '../../components/CharacterDetails/CharacterDetails';
import type { Character } from '../../types/Character';

const character: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://example.com/rick.png',
  episode: ['episode/1', 'episode/2'],
};

describe('CharacterDetails', () => {
  it('renders character details', async () => {
    const router = createMemoryRouter(
      [
        {
          path: '/character/:id',
          element: <CharacterDetails />,
          loader: () => character,
          errorElement: <CharacterDetailsErrorBoundary />,
        },
      ],
      {
        initialEntries: ['/character/1?page=2'],
      },
    );

    render(<RouterProvider router={router} />);

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();

    expect(screen.getByRole('complementary')).toBeInTheDocument();
    expect(screen.getByText('Alive')).toBeInTheDocument();
    expect(screen.getByText('Human')).toBeInTheDocument();
    expect(screen.getByText('Male')).toBeInTheDocument();
    expect(screen.getByText('Earth')).toBeInTheDocument();
    expect(screen.getByText('Citadel of Ricks')).toBeInTheDocument();

    expect(screen.getByRole('img', { name: 'Rick Sanchez' })).toHaveAttribute(
      'src',
      character.image,
    );

    expect(screen.getByRole('link', { name: /close/iu })).toHaveAttribute('href', '/?page=2');
  });
});
