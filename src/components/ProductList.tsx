import { useAppSelector } from '../store/hooks';
import { selectProducts } from '../store/selectors';
import { ProductCard } from './ProductCard';
import './ProductList.css';

export function ProductList() {
  const products = useAppSelector(selectProducts);

  return (
    <section className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}
