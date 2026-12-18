import { Link, useLocation, useSearchParams } from 'react-router';
import './Pagination.css';

type PaginationProps = {
  currentPage: number;
  totalPages: number;
};

export function Pagination({ currentPage, totalPages }: PaginationProps) {
  const [searchParams] = useSearchParams();
  const location = useLocation();

  function getPageUrl(page: number): string {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(page));
    return `${location.pathname}?${params.toString()}`;
  }

  return (
    <nav className="pagination" aria-label="Pagination">
      {currentPage > 1 && (
        <Link className="pagination-link" to={getPageUrl(currentPage - 1)}>
          ← Previous
        </Link>
      )}

      <span className="pagination-info">
        Page {currentPage} of {totalPages}
      </span>

      {currentPage < totalPages && (
        <Link className="pagination-link" to={getPageUrl(currentPage + 1)}>
          Next →
        </Link>
      )}
    </nav>
  );
}
