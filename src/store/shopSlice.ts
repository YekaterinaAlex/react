import type { ShopState } from '../types/Product';
import products from '../data/product.json';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export const initialState: ShopState = {
  products,
  cart: [],
};

const shopSlice = createSlice({
  name: 'shop',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<number>) {
      const productId = action.payload;

      const existingItem = state.cart.find((item) => item.productId === productId);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cart.push({
          productId,
          quantity: 1,
        });
      }
    },

    removeFromCart(state, action: PayloadAction<number>) {
      const productId = action.payload;

      state.cart = state.cart.filter((item) => item.productId !== productId);
    },

    increaseQuantity(state, action: PayloadAction<number>) {
      const productId = action.payload;
      const existingItem = state.cart.find((item) => item.productId === productId);
      if (existingItem) {
        existingItem.quantity += 1;
      }
    },

    decreaseQuantity(state, action: PayloadAction<number>) {
      const productId = action.payload;

      const existingItem = state.cart.find((item) => item.productId === productId);

      if (!existingItem) {
        return;
      }

      if (existingItem.quantity > 1) {
        existingItem.quantity -= 1;
      } else {
        state.cart = state.cart.filter((item) => item.productId !== productId);
      }
    },
  },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity } = shopSlice.actions;
export default shopSlice.reducer;
