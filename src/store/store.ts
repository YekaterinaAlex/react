import { configureStore } from '@reduxjs/toolkit';
import shopReducer, { initialState } from './shopSlice';
import { loadCart, saveCart } from './cartStorage';

export const store = configureStore({
  reducer: {
    shop: shopReducer,
  },
  preloadedState: {
    shop: {
      ...initialState,
      cart: loadCart(),
    },
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

let previousCart = store.getState().shop.cart;

store.subscribe(() => {
  const currentCart = store.getState().shop.cart;

  if (previousCart !== currentCart) {
    saveCart(currentCart);
    previousCart = currentCart;
  }
});
