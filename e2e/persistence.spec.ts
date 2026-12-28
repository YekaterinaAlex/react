import { test, expect } from '@playwright/test';

test('preserves the cart after page reload', async ({ page }) => {
  await page.goto('/');

  const product = page.getByRole('article').filter({
    has: page.getByRole('heading', {
      name: 'Teddy Bear',
      exact: true,
    }),
  });

  const addButton = product.getByRole('button', {
    name: /add to cart/iu,
  });

  await addButton.click();
  await addButton.click();

  const cartLink = page.getByRole('link', { name: /cart/iu });

  await expect(cartLink).toContainText('Cart (2)');
  await expect(cartLink).toContainText('$39.98');

  await page.reload();

  await expect(cartLink).toContainText('Cart (2)');
  await expect(cartLink).toContainText('$39.98');

  await cartLink.click();

  await expect(page).toHaveURL('/cart');

  await expect(page.getByRole('heading', { name: 'Teddy Bear' })).toBeVisible();

  await expect(page.getByText('Total items: 2')).toBeVisible();
  await expect(page.getByText('Total price: $39.98')).toBeVisible();
});
