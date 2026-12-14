import { Outlet } from 'react-router';

export default function CatalogPage() {
  return (
    <>
      <h1>Character Catalog</h1>
      <p>Character list will appear here</p>
      <Outlet />
    </>
  );
}
