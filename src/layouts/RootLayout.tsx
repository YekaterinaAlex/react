import { Link, NavLink, Outlet } from 'react-router';

import './RootLayout.css';

export default function RootLayout() {
  return (
    <div className="root-layout">
      <header className="header">
        <div className="header-content">
          <Link to="/?page=1" className="logo">
            Rick & Morty
          </Link>

          <nav className="navigation" aria-label="Main navigation">
            <NavLink to="/?page=1" className="nav-link">
              Home
            </NavLink>

            <NavLink to="/about" className="nav-link">
              About
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
