import { NavLink, Outlet } from 'react-router';

export default function RootLayout() {
  return (
    <>
      <header>
        <nav>
          <NavLink to="/?page=1" end>
            Home
          </NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </>
  );
}
