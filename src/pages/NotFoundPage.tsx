import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <>
      <h1>404 — Page not found</h1>
      <p>Page does not exist</p>
      <Link to="/?page=1">Go home</Link>
    </>
  );
}
