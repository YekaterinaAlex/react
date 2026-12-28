import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';

import { Cart } from '../../components/Cart';
import shopReducer, { initialState } from '../../store/shopSlice';

function renderCart() {
  const store = configureStore({
    reducer: {
      shop: shopReducer,
    },
    preloadedState: {
      shop: {
        ...initialState,
        cart: [{ productId: 1, quantity: 2 }],
      },
    },
  });

  render(
    <Provider store={store}>
      <Cart />
    </Provider>,
  );

  return store;
}

describe('Cart', () => {
  it('renders cart items and summary', () => {
    renderCart();

    expect(screen.getByRole('heading', { name: 'Teddy Bear' })).toBeInTheDocument();

    expect(screen.getByText('Total items: 2')).toBeInTheDocument();

    expect(screen.getByText('Total price: $39.98')).toBeInTheDocument();
  });
});

describe('Cart quantity controls', () => {
  it('increases product quantity', async () => {
    const user = userEvent.setup();
    const store = renderCart();

    await user.click(
      screen.getByRole('button', {
        name: 'Increase quantity of Teddy Bear',
      }),
    );

    expect(store.getState().shop.cart).toEqual([{ productId: 1, quantity: 3 }]);

    expect(screen.getByText('Total price: $59.97')).toBeInTheDocument();
  });

  it('decreases product quantity', async () => {
    const user = userEvent.setup();
    const store = renderCart();

    await user.click(
      screen.getByRole('button', {
        name: 'Decrease quantity of Teddy Bear',
      }),
    );

    expect(store.getState().shop.cart).toEqual([{ productId: 1, quantity: 1 }]);

    expect(screen.getByText('Total price: $19.99')).toBeInTheDocument();
  });
});

describe('Cart removal', () => {
  it('removes a product and shows the empty state', async () => {
    const user = userEvent.setup();
    const store = renderCart();

    await user.click(screen.getByRole('button', { name: /remove/iu }));

    expect(store.getState().shop.cart).toEqual([]);

    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();

    expect(screen.queryByRole('heading', { name: 'Teddy Bear' })).not.toBeInTheDocument();
  });
});
