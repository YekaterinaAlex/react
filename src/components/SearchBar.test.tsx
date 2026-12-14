import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SearchBar } from './SearchBar';
import userEvent from '@testing-library/user-event';

describe('SearchBar', () => {
  it('shows an error and does not search when input is empty', async () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} isLoading={false} />);

    await userEvent.click(screen.getByRole('button', { name: 'Search' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a city name');
    expect(onSearch).not.toHaveBeenCalled();
  });

  it('calls onSearch with city and units', async () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} isLoading={false} />);

    await userEvent.type(screen.getByRole('textbox', { name: 'City' }), 'london');
    await userEvent.click(screen.getByRole('radio', { name: 'Imperial (°F)' }));
    await userEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).toHaveBeenCalledWith('london', 'imperial');
  });
});
