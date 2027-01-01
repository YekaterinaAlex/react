import { render, screen } from '@testing-library/react';
import { App } from './App';

vi.mock('./components/RepositoryList', () => ({
  RepositoryList: () => null,
}));

describe('App', () => {
  it('renders the main heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /github explorer/iu })).toBeInTheDocument();
  });
});
