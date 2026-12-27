import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';

import { ProductCard } from '../../components/ProductCard';
import shopReducer from '../../store/shopSlice';
import type { Product } from '../../types/Product';

const mockProduct: Product = {
  id: 1,
  title: 'Teddy Bear',
  price: 19.99,
  description: 'A soft and cuddly teddy bear.',
  category: 'Teddy Bears',
  image: '/images/teddy-bear.png',
};

function renderProductCard() {
  const store = configureStore({
    reducer: {
      shop: shopReducer,
    },
  });

  render(
    <Provider store={store}>
      <ProductCard product={mockProduct} />
    </Provider>,
  );

  return store;
}

describe('ProductCard', () => {
  it('renders product information', () => {
    renderProductCard();

    expect(screen.getByRole('heading', { name: 'Teddy Bear' })).toBeInTheDocument();

    expect(screen.getByRole('img', { name: 'Teddy Bear' })).toBeInTheDocument();

    expect(screen.getByText('$19.99')).toBeInTheDocument();
  });

  it('adds the product to the cart when clicked', async () => {
    const user = userEvent.setup();
    const store = renderProductCard();

    await user.click(screen.getByRole('button', { name: /add to cart/iu }));

    expect(store.getState().shop.cart).toEqual([{ productId: 1, quantity: 1 }]);
  });

  it('increases quantity when clicked twice', async () => {
    const user = userEvent.setup();
    const store = renderProductCard();

    const addButton = screen.getByRole('button', {
      name: /add to cart/iu,
    });

    await user.click(addButton);
    await user.click(addButton);

    expect(store.getState().shop.cart).toEqual([{ productId: 1, quantity: 2 }]);
  });
});
