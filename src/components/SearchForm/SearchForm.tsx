import { Form, useSearchParams } from 'react-router';
import './SearchForm.css';

export function SearchForm() {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';
  return (
    <Form method="get" action="/" className="search-form">
      <input
        className="search-input"
        type="search"
        name="search"
        defaultValue={search}
        placeholder="Search characters..."
        aria-label="Search characters"
      />

      <input type="hidden" name="page" value="1" />

      <button className="search-button" type="submit">
        Search
      </button>
    </Form>
  );
}
