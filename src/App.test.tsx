import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { App } from './App';

vi.mock('./api/characters', () => ({
  getCharacters: vi.fn().mockResolvedValue({
    status: 'empty',
  }),
}));

describe('App', () => {
  it('renders the catalog heading', async () => {
    render(<App />);

    expect(
      await screen.findByRole('heading', {
        name: /character catalog/iu,
      }),
    ).toBeInTheDocument();
  });
});
