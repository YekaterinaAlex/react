import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './store';

export const selectProducts = (state: RootState) => {
  return state.shop.products;
};

export const selectCart = (state: RootState) => {
  return state.shop.cart;
};

export const selectTotalQuantity = (state: RootState) =>
  selectCart(state).reduce((total, item) => total + item.quantity, 0);

export const selectTotalPrice = (state: RootState) => {
  const products = selectProducts(state);
  const cart = selectCart(state);

  return cart.reduce((total, item) => {
    const product = products.find((candidate) => candidate.id === item.productId);
    if (!product) {
      return total;
    }
    return total + item.quantity * product.price;
  }, 0);
};

export const selectCartRows = createSelector([selectProducts, selectCart], (products, cart) =>
  cart
    .map((item) => {
      const product = products.find((candidate) => candidate.id === item.productId);

      if (!product) {
        return null;
      }

      return {
        productId: product.id,
        title: product.title,
        image: product.image,
        price: product.price,
        quantity: item.quantity,
      };
    })
    .filter((row) => row !== null),
);
