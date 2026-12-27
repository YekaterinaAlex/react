import { useAppSelector } from '../store/hooks';
import { selectTotalQuantity } from '../store/selectors';
import './Header.css';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const totalQuantity = useAppSelector(selectTotalQuantity);

  return (
    <header className="header">
      <h1>Toy store</h1>
      <div className="header-actions">
        <ThemeToggle />

        <div className="header-cart">🛒 Cart ({totalQuantity})</div>
      </div>
    </header>
  );
}
