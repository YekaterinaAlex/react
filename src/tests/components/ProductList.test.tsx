import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';

import { ProductList } from '../../components/ProductList';
import shopReducer from '../../store/shopSlice';

describe('ProductList', () => {
  it('renders all products from the store', () => {
    const store = configureStore({
      reducer: {
        shop: shopReducer,
      },
    });

    render(
      <Provider store={store}>
        <ProductList />
      </Provider>,
    );

    expect(screen.getAllByRole('article')).toHaveLength(12);

    expect(screen.getByRole('heading', { name: 'Teddy Bear' })).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Owl Plush' })).toBeInTheDocument();

    expect(screen.getAllByRole('button', { name: /add to cart/iu })).toHaveLength(12);
  });
});
