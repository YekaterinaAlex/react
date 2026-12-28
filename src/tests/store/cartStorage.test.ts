import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { loadCart, saveCart } from '../../store/cartStorage';

const STORAGE_KEY = 'mini-shop-cart';
const mockCart = [{ productId: 1, quantity: 2 }];

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

describe('cart storage', () => {
  it('saves the cart to localStorage', () => {
    saveCart(mockCart);

    expect(localStorage.getItem(STORAGE_KEY)).toBe(JSON.stringify(mockCart));
  });

  it('restores the saved cart', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockCart));

    expect(loadCart()).toEqual(mockCart);
  });

  it('returns an empty cart when storage is empty', () => {
    expect(loadCart()).toEqual([]);
  });

  it.each(['invalid json', '{}', 'null', '"cart"'])(
    'returns an empty cart for invalid data: %s',
    (value) => {
      localStorage.setItem(STORAGE_KEY, value);

      expect(loadCart()).toEqual([]);
    },
  );
});

describe('cart storage validation', () => {
  it('filters invalid cart items', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        { productId: 1, quantity: 2 },
        { productId: 2, quantity: -1 },
        { productId: 3, quantity: 'two' },
        { productId: 4, quantity: 0 },
        { productId: -5, quantity: 1 },
        { productId: 6 },
        null,
      ]),
    );

    expect(loadCart()).toEqual(mockCart);
  });
});

describe('cart storage error handling', () => {
  it('handles storage write errors', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage unavailable');
    });

    expect(() => saveCart(mockCart)).not.toThrow();
  });

  it('handles storage read errors', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage unavailable');
    });

    expect(loadCart()).toEqual([]);
  });
});
