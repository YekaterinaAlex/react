import { useSearchRepositoriesQuery } from '../api/githubApi';

export function RepositoryList() {
  const { data, isLoading, isFetching, isError } = useSearchRepositoriesQuery({
    search: 'react',
    page: 1,
    perPage: 10,
  });

  if (isLoading) {
    return <p>Loading repositories...</p>;
  }
  if (isError) {
    return <p>Failed to load repositories</p>;
  }

  return (
    <section>
      {isFetching && <p>Updating repositories...</p>}
      {data?.items.map((repo) => {
        return (
          <article key={repo.id}>
            <h2>{repo.full_name}</h2>
            <p>{repo.description ?? 'No description available'}</p>
          </article>
        );
      })}
    </section>
  );
}
