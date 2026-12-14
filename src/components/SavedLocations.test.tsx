import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { SavedLocation } from '../types';
import { SavedLocations } from './SavedLocations';

const paris: SavedLocation = {
  id: '1',
  name: 'Paris',
  latitude: 48.85,
  longitude: 2.35,
  units: 'metric',
  status: 'success',
  weather: { tempC: 12, code: 3, fetchedAt: 1000 },
};
describe('savedLocations', () => {
  it('shows a message when the list is empty', () => {
    render(
      <SavedLocations locations={[]} onRemove={vi.fn()} onRefresh={vi.fn()} isRefreshing={false} />,
    );
    expect(screen.getByText('No saved locations yet')).toBeInTheDocument();
  });

  it('calls onRemove with the location id', async () => {
    const onRemove = vi.fn();
    render(
      <SavedLocations
        locations={[paris]}
        onRemove={onRemove}
        onRefresh={vi.fn()}
        isRefreshing={false}
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Remove' }));
    expect(onRemove).toHaveBeenCalledWith(paris.id);
  });

  it('calls onRefresh with the location id', async () => {
    const onRefresh = vi.fn();
    render(
      <SavedLocations
        locations={[paris]}
        onRemove={vi.fn()}
        onRefresh={onRefresh}
        isRefreshing={false}
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Refresh' }));
    expect(onRefresh).toHaveBeenCalledWith(paris.id);
  });
});

describe('savedLocations', () => {
  it('refresh is disabled when refreshing', () => {
    render(
      <SavedLocations
        locations={[paris]}
        onRemove={vi.fn()}
        onRefresh={vi.fn()}
        isRefreshing={true}
      />,
    );
    expect(screen.getByRole('button', { name: 'Refresh' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Remove' })).toBeEnabled();
  });

  it('shows the error of a failed location', () => {
    const failed: SavedLocation = {
      ...paris,
      status: 'error',
      error: 'Network error',
    };
    render(
      <SavedLocations
        locations={[failed]}
        onRemove={vi.fn()}
        onRefresh={vi.fn()}
        isRefreshing={false}
      />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Network error');
  });
});
