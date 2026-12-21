import { test, expect } from '@playwright/test';
import { mockApi } from './mockApi';

test.beforeEach(async ({ page }) => {
  await mockApi(page);
});
test('opens and closes character details', async ({ page }) => {
  await page.goto('/?page=2');

  const characterLink = page
    .getByRole('link')
    .filter({ has: page.getByRole('article') })
    .first();

  await expect(characterLink).toBeVisible();

  const characterName = await characterLink.getByRole('heading', { level: 2 }).innerText();

  await characterLink.click();
  await expect(page).toHaveURL(/\/character\/\d+\?page=2$/u);
  const details = page.getByRole('complementary');

  await expect(details).toBeVisible();

  await expect(details.getByRole('heading', { name: characterName })).toBeVisible();
  await expect(characterLink).toBeVisible();
  await expect(page.getByRole('article').first()).toBeVisible();
  const closeLink = details.getByRole('link', {
    name: /close/iu,
  });

  await closeLink.click();

  await expect(page).toHaveURL('/?page=2');
  await expect(details).not.toBeVisible();
  await expect(characterLink).toBeVisible();
});
