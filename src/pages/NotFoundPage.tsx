import { Link } from 'react-router';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <section className="not-found-page">
      <h1>404 — Page not found</h1>
      <p>Page does not exist</p>
      <Link to="/?page=1">Go home</Link>
    </section>
  );
}
