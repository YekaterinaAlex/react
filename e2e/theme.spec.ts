import { test, expect } from '@playwright/test';

test('toggles theme and preserves it across navigation', async ({ page }) => {
  await page.goto('/');

  const html = page.locator('html');

  const themeToggle = page.getByRole('button', {
    name: 'Dark mode',
  });

  await expect(html).toHaveAttribute('data-theme', 'light');
  await expect(themeToggle).toHaveAttribute('aria-pressed', 'false');

  await themeToggle.click();

  await expect(html).toHaveAttribute('data-theme', 'dark');
  await expect(themeToggle).toHaveAttribute('aria-pressed', 'true');

  await page.getByRole('link', { name: /cart/iu }).click();

  await expect(page).toHaveURL('/cart');
  await expect(html).toHaveAttribute('data-theme', 'dark');

  await themeToggle.click();

  await expect(html).toHaveAttribute('data-theme', 'light');
  await expect(themeToggle).toHaveAttribute('aria-pressed', 'false');
});
