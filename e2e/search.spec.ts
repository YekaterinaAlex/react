import { test, expect } from '@playwright/test';
import { mockApi } from './mockApi';

test.beforeEach(async ({ page }) => {
  await mockApi(page);
});
test('searches characters and resets pagination', async ({ page }) => {
  page.on('requestfailed', (request) => {
    console.log(request.url(), request.failure()?.errorText);
  });
  await page.goto('/?page=2');

  const searchInput = page.getByRole('searchbox');
  const searchButton = page.getByRole('button', {
    name: /search/iu,
  });

  const characters = page.getByRole('article').getByRole('heading', { level: 2 });

  await expect(characters.first()).toBeVisible();

  await searchInput.fill('morty');
  await searchButton.click();

  await expect(page).toHaveURL(
    (url) =>
      url.pathname === '/' &&
      url.searchParams.get('page') === '1' &&
      url.searchParams.get('search') === 'morty',
  );
  await expect(searchInput).toHaveValue('morty');
  await expect(characters.first()).toBeVisible();

  const names = await characters.allTextContents();

  expect(names.length).toBeGreaterThan(0);
  expect(names.every((name) => name.toLowerCase().includes('morty'))).toBe(true);
});
