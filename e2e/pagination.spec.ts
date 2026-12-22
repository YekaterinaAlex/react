import { test, expect } from '@playwright/test';
import { mockApi } from './mockApi';

test.beforeEach(async ({ page }) => {
  await mockApi(page);
});
test('navigates between catalog pages', async ({ page }) => {
  await page.goto('/?page=1');

  const pagination = page.getByRole('navigation', {
    name: 'Pagination',
  });

  const nextLink = pagination.getByRole('link', {
    name: /next/iu,
  });

  const previousLink = pagination.getByRole('link', {
    name: /previous/iu,
  });

  const firstCharacter = page.getByRole('article').first().getByRole('heading', { level: 2 });

  await expect(pagination).toBeVisible();
  await expect(pagination).toContainText('Page 1 of');
  await expect(previousLink).toHaveCount(0);

  await expect(firstCharacter).toBeVisible();
  const firstCharacterName = await firstCharacter.innerText();

  await nextLink.click();

  await expect(page).toHaveURL('/?page=2');
  await expect(pagination).toContainText('Page 2 of');
  await expect(previousLink).toBeVisible();
  await expect(firstCharacter).toBeVisible();
  await expect(firstCharacter).not.toHaveText(firstCharacterName);

  await previousLink.click();

  await expect(page).toHaveURL('/?page=1');
  await expect(pagination).toContainText('Page 1 of');
  await expect(previousLink).toHaveCount(0);
  await expect(firstCharacter).toBeVisible();
  await expect(firstCharacter).toHaveText(firstCharacterName);
});
