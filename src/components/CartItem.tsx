import { useAppDispatch } from '../store/hooks';
import { decreaseQuantity, increaseQuantity, removeFromCart } from '../store/shopSlice';
import './CartItems.css';

type CartItemProps = {
  item: {
    productId: number;
    title: string;
    image: string;
    price: number;
    quantity: number;
  };
};

export function CartItem({ item }: CartItemProps) {
  const dispatch = useAppDispatch();

  return (
    <article className="cart-item">
      <img src={item.image} alt={item.title} />

      <h3>{item.title}</h3>

      <p>${item.price.toFixed(2)}</p>

      <div className="cart-item-quantity">
        <button
          type="button"
          aria-label={`Decrease quantity of ${item.title}`}
          onClick={() => dispatch(decreaseQuantity(item.productId))}
        >
          −
        </button>

        <span>{item.quantity}</span>

        <button
          type="button"
          aria-label={`Increase quantity of ${item.title}`}
          onClick={() => dispatch(increaseQuantity(item.productId))}
        >
          +
        </button>
      </div>
      <button
        type="button"
        aria-label={`Remove ${item.title} from cart`}
        onClick={() => dispatch(removeFromCart(item.productId))}
      >
        Remove
      </button>
      <p>Subtotal: ${(item.quantity * item.price).toFixed(2)}</p>
    </article>
  );
}
