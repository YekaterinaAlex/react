import { describe, expect, it } from 'vitest';
import { render, renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ThemeProvider } from '../../context/ThemeProvider';
import { ThemeToggle } from '../../components/ThemeToggle';
import { useTheme } from '../../context/useTheme';

describe('Theme Context', () => {
  it('uses light theme by default', () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    );

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });

  it('switches between light and dark themes', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    );

    const button = screen.getByRole('button', { name: 'Dark mode' });

    await user.click(button);

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');

    expect(button).toHaveAttribute('aria-pressed', 'true');

    await user.click(button);

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });

  it('throws when useTheme is called outside ThemeProvider', () => {
    expect(() => renderHook(() => useTheme())).toThrow(
      'useTheme must be used within ThemeProvider',
    );
  });
});
