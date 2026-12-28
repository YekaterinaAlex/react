import test, { expect } from '@playwright/test';

test('adds a product and preserves the cart across navigation', async ({ page }) => {
  await page.goto('/');

  const product = page.getByRole('article').filter({
    has: page.getByRole('heading', {
      name: 'Teddy Bear',
      exact: true,
    }),
  });

  await expect(product).toBeVisible();

  await product
    .getByRole('button', {
      name: /add to cart/iu,
    })
    .click();

  const cartLink = page.getByRole('link', { name: /cart/iu });

  await expect(cartLink).toContainText('Cart (1)');
  await expect(cartLink).toContainText('$19.99');

  await cartLink.click();

  await expect(page.getByRole('heading', { name: 'Teddy Bear' })).toBeVisible();

  await expect(page.getByText('Total price: $19.99', { exact: true })).toBeVisible();

  await page.getByRole('link', { name: 'Shop', exact: true }).click();

  await expect(page).toHaveURL('/');
  await expect(cartLink).toContainText('Cart (1)');
  await expect(cartLink).toContainText('$19.99');
});

test('changes product quantity and recalculates total', async ({ page }) => {
  await page.goto('/');

  const product = page.getByRole('article').filter({
    has: page.getByRole('heading', {
      name: 'Teddy Bear',
      exact: true,
    }),
  });

  await product.getByRole('button', { name: /add to cart/iu }).click();

  await page.getByRole('link', { name: /cart/iu }).click();

  const increaseButton = page.getByRole('button', {
    name: 'Increase quantity of Teddy Bear',
  });

  const decreaseButton = page.getByRole('button', {
    name: 'Decrease quantity of Teddy Bear',
  });

  await increaseButton.click();

  await expect(page.getByText('Total items: 2')).toBeVisible();
  await expect(page.getByText('Total price: $39.98')).toBeVisible();

  await decreaseButton.click();

  await expect(page.getByText('Total items: 1')).toBeVisible();
  await expect(page.getByText('Total price: $19.99')).toBeVisible();

  await decreaseButton.click();

  await expect(page.getByText('Your cart is empty.')).toBeVisible();
  await expect(page.getByText('Total price: $0.00')).toBeVisible();
});

test('updates quantity and recalculates the total', async ({ page }) => {
  await page.goto('/');

  const product = page.getByRole('article').filter({
    has: page.getByRole('heading', {
      name: 'Teddy Bear',
      exact: true,
    }),
  });

  await product.getByRole('button', { name: /add to cart/iu }).click();

  await page.getByRole('link', { name: /cart/iu }).click();

  const increaseButton = page.getByRole('button', {
    name: 'Increase quantity of Teddy Bear',
  });

  const decreaseButton = page.getByRole('button', {
    name: 'Decrease quantity of Teddy Bear',
  });

  await increaseButton.click();

  await expect(page.getByText('Total items: 2')).toBeVisible();
  await expect(page.getByText('Total price: $39.98')).toBeVisible();

  await decreaseButton.click();

  await expect(page.getByText('Total items: 1')).toBeVisible();
  await expect(page.getByText('Total price: $19.99')).toBeVisible();

  await decreaseButton.click();

  await expect(page.getByText('Your cart is empty.')).toBeVisible();
  await expect(page.getByText('Total price: $0.00')).toBeVisible();
});
