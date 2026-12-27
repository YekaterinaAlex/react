import shopReducer, {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from '../../store/shopSlice';

describe('shopSlice', () => {
  it('adds a new product to the cart', () => {
    const state = shopReducer(undefined, addToCart(1));
    expect(state.cart).toEqual([{ productId: 1, quantity: 1 }]);
  });

  it('increases quantity when adding the same product', () => {
    const prevState = shopReducer(undefined, addToCart(1));

    const nextState = shopReducer(prevState, addToCart(1));

    expect(nextState.cart).toEqual([{ productId: 1, quantity: 2 }]);
    expect(prevState.cart[0]?.quantity).toBe(1);
  });

  it('removes from the cart', () => {
    const previousState = shopReducer(undefined, addToCart(1));
    const state = shopReducer(previousState, removeFromCart(1));
    expect(state.cart).toEqual([]);
  });

  it('increases quantity of an existing product', () => {
    const prevState = shopReducer(undefined, addToCart(1));
    const nextState = shopReducer(prevState, increaseQuantity(1));

    expect(nextState.cart).toEqual([{ productId: 1, quantity: 2 }]);
  });

  it('decreases quantity of an existing product', () => {
    const initialState = shopReducer(undefined, addToCart(1));

    const prevState = shopReducer(initialState, addToCart(1));

    const nextState = shopReducer(prevState, decreaseQuantity(1));

    expect(nextState.cart).toEqual([{ productId: 1, quantity: 1 }]);
  });

  it('removes a product when quantity reaches zero', () => {
    const prevState = shopReducer(undefined, addToCart(1));

    const nextState = shopReducer(prevState, decreaseQuantity(1));
    expect(nextState.cart).toEqual([]);
  });
});
