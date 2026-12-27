import { useAppSelector } from '../store/hooks';
import { selectTotalPrice, selectTotalQuantity } from '../store/selectors';
import './CartSummary.css';

export function CartSummary() {
  const totalQuantity = useAppSelector(selectTotalQuantity);
  const totalPrice = useAppSelector(selectTotalPrice);
  return (
    <section className="cart-summary">
      <h3>Order Summary</h3>
      <p>Total items: {totalQuantity}</p>
      <p>Total price: ${totalPrice.toFixed(2)}</p>
    </section>
  );
}
