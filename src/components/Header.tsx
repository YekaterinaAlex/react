import { NavLink } from 'react-router';
import { useAppSelector } from '../store/hooks';
import { selectTotalPrice, selectTotalQuantity } from '../store/selectors';
import './Header.css';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const totalQuantity = useAppSelector(selectTotalQuantity);
  const totalPrice = useAppSelector(selectTotalPrice);

  return (
    <header className="header">
      <h1>Toy store</h1>
      <nav className="header-nav" aria-label="Main navigation">
        <NavLink to="/" end>
          Shop
        </NavLink>
        <div className="header-actions">
          <ThemeToggle />

          <NavLink to="/cart" className="header-cart">
            🛒 Cart ({totalQuantity}) · ${totalPrice.toFixed(2)}
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
