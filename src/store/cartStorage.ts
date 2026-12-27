import type { CartItem } from '../types/Product';

const CART_STORAGE_KEY = 'mini-shop-cart';

export function saveCart(cart: CartItem[]): void {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Keep the cart usable if localStorage is unavailable.
  }
}

export function loadCart(): CartItem[] {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!savedCart) {
      return [];
    }

    const parsed: unknown = JSON.parse(savedCart);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item: unknown) => isCartItem(item));
  } catch {
    return [];
  }
}

function isCartItem(value: unknown): value is CartItem {
  return (
    typeof value === 'object' &&
    value !== null &&
    'productId' in value &&
    'quantity' in value &&
    typeof value.productId === 'number' &&
    typeof value.quantity === 'number' &&
    Number.isSafeInteger(value.productId) &&
    Number.isSafeInteger(value.quantity) &&
    value.productId > 0 &&
    value.quantity > 0
  );
}
