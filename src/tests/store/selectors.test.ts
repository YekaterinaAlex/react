import { describe, expect, it } from 'vitest';
import type { RootState } from '../../store/store';
import { initialState } from '../../store/shopSlice';
import {
  selectProducts,
  selectCart,
  selectTotalQuantity,
  selectTotalPrice,
  selectCartRows,
} from '../../store/selectors';

const state: RootState = {
  shop: {
    ...initialState,
    cart: [
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 1 },
    ],
  },
};

describe('shop selectors', () => {
  it('returns products', () => {
    expect(selectProducts(state)).toBe(state.shop.products);
  });

  it('returns cart items', () => {
    expect(selectCart(state)).toBe(state.shop.cart);
  });

  it('calculates total quantity', () => {
    expect(selectTotalQuantity(state)).toBe(3);
  });

  it('calculates total price', () => {
    expect(selectTotalPrice(state)).toBeCloseTo(56.97, 2);
  });
});

describe('selectCartRows', () => {
  it('combines product and cart data', () => {
    const rows = selectCartRows(state);

    expect(rows).toHaveLength(2);

    expect(rows[0]).toEqual({
      productId: 1,
      title: 'Teddy Bear',
      image: '/images/teddy-bear.png',
      price: 19.99,
      quantity: 2,
    });
  });

  it('returns a memoized result for unchanged inputs', () => {
    const firstResult = selectCartRows(state);

    const secondResult = selectCartRows({
      shop: { ...state.shop },
    });

    expect(firstResult).toBe(secondResult);
  });
});

describe('selectors with missing products', () => {
  const invalidState: RootState = {
    shop: {
      ...initialState,
      cart: [{ productId: 999, quantity: 1 }],
    },
  };

  it('skips missing products when calculating total price', () => {
    expect(selectTotalPrice(invalidState)).toBe(0);
  });

  it('excludes missing products from cart rows', () => {
    expect(selectCartRows(invalidState)).toEqual([]);
  });
});
