import {
  isRouteErrorResponse,
  useLoaderData,
  useRouteError,
  type LoaderFunctionArgs,
} from 'react-router';
import { getCharacterById } from '../api/characters';
import './CharacterDetails.css';
import { CloseDetailsLink } from './CloseDetailsLink';

export function characterLoader({ request, params }: LoaderFunctionArgs) {
  const id = params.id;
  if (!id || !/^[1-9]\d*$/u.test(id)) {
    throw new Response('Character not found', {
      status: 404,
    });
  }
  return getCharacterById(id, request.signal);
}

export function CharacterDetailsErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <>
        <CloseDetailsLink />
        <p className="character-details-error">Character not found.</p>
      </>
    );
  }

  return (
    <>
      <p className="character-details-error">Failed to load character details.</p>
      <CloseDetailsLink />
    </>
  );
}

export default function CharacterDetails() {
  const character = useLoaderData<typeof characterLoader>();
  return (
    <aside className="character-details">
      <CloseDetailsLink />
      <img className="character-details-image" src={character.image} alt={character.name} />

      <h2 className="character-details-title">{character.name}</h2>

      <div className="character-details-info">
        <p className="character-status" data-status={character.status}>
          {character.status}
        </p>

        <p>
          <strong>Species:</strong> {character.species}
        </p>
        <p>
          <strong>Gender:</strong> {character.gender}
        </p>
        <p>
          <strong>Origin:</strong> {character.origin.name}
        </p>
        <p>
          <strong>Location:</strong> {character.location.name}
        </p>
        <p>
          <strong>Episodes:</strong> {character.episode.length}
        </p>
      </div>
    </aside>
  );
}
