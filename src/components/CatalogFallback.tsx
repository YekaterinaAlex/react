import { LoadingSpinner } from './LoadingSpinner/LoadingSpinner';
import '../pages/Catalog/CatalogPage.css';

export function CatalogFallback() {
  return (
    <section className="catalog-page">
      <h1 className="catalog-title">Character Catalog</h1>
      <LoadingSpinner message="Loading characters..." />
    </section>
  );
}
