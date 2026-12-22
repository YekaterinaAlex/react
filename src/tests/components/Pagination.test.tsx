import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';

import { Pagination } from '../../components/Pagination/Pagination';

describe('Pagination', () => {
  it('renders pagination on the first page', () => {
    render(
      <MemoryRouter initialEntries={['/?page=1&search=rick']}>
        <Pagination currentPage={1} totalPages={3} />
      </MemoryRouter>,
    );

    expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();

    expect(screen.queryByRole('link', { name: /previous/iu })).not.toBeInTheDocument();

    const nextLink = screen.getByRole('link', {
      name: /next/iu,
    });

    expect(nextLink).toBeInTheDocument();
    expect(nextLink).toHaveAttribute('href', '/?page=2&search=rick');
  });
});
