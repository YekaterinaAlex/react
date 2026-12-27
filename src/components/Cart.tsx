import { useAppSelector } from '../store/hooks';
import { selectCartRows } from '../store/selectors';
import { CartItem } from './CartItem';
import { CartSummary } from './CartSummary';
import './Cart.css';

export function Cart() {
  const cartRows = useAppSelector(selectCartRows);

  return (
    <section className="cart">
      <h2>Shopping Cart</h2>
      {cartRows.length === 0 && <p>Your cart is empty.</p>}
      <div className="cart-items">
        {cartRows.map((item) => (
          <CartItem key={item.productId} item={item} />
        ))}
      </div>
      <CartSummary />
    </section>
  );
}
