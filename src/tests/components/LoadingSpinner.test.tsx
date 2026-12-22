import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LoadingSpinner } from '../../components/LoadingSpinner/LoadingSpinner';

describe('LoadingSpinner', () => {
  it('renders the loading indicator', () => {
    render(<LoadingSpinner message="Loading..." />);

    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('displays the provided loading message', () => {
    render(<LoadingSpinner message="Loading characters..." />);

    expect(screen.getByText('Loading characters...')).toBeInTheDocument();
  });
});
