import { Link, useSearchParams } from 'react-router';

export function CloseDetailsLink() {
  const [searchParams] = useSearchParams();

  return (
    <Link
      className="character-details-close"
      aria-label="Close character details"
      to={{
        pathname: '/',
        search: searchParams.toString(),
      }}
    >
      ×
    </Link>
  );
}
