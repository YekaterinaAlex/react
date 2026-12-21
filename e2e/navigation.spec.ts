import { test, expect } from '@playwright/test';
import { mockApi } from './mockApi';

test.beforeEach(async ({ page }) => {
  await mockApi(page);
});
test('displays the 404 page and returns to the catalog', async ({ page }) => {
  await page.goto('/unknown-route');

  await expect(page.getByRole('heading', { name: /404/iu })).toBeVisible();

  const homeLink = page.getByRole('link', {
    name: 'Go home',
    exact: true,
  });

  await expect(homeLink).toBeVisible();
  await homeLink.click();

  await expect(page).toHaveURL('/?page=1');

  await expect(page.getByRole('heading', { name: /character catalog/iu })).toBeVisible();

  await expect(page.getByRole('article').first()).toBeVisible();
});
