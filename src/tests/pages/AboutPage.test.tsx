import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import AboutPage from '../../pages/About/AboutPage';

describe('AboutPage', () => {
  it('renders the page heading', () => {
    render(<AboutPage />);

    expect(screen.getByRole('heading', { level: 1, name: /about/iu })).toBeInTheDocument();
  });

  it('displays information about the author', () => {
    render(<AboutPage />);

    expect(screen.getByText(/yekaterina/iu)).toBeInTheDocument();
  });

  it('renders a link to RS School', () => {
    render(<AboutPage />);

    const link = screen.getByRole('link', { name: /rs school/iu });

    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', expect.stringContaining('rs.school'));
  });
});
