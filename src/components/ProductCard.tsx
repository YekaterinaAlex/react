import { useAppDispatch } from '../store/hooks';
import { addToCart } from '../store/shopSlice';
import type { Product } from '../types/Product';
import './ProductCart.css';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();

  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} />
      <h2>{product.title}</h2>
      <p className="product-description">{product.description}</p>
      <p className="product-price">${product.price.toFixed(2)}</p>
      <button type="button" onClick={() => dispatch(addToCart(product.id))}>
        Add to cart
      </button>
    </article>
  );
}
