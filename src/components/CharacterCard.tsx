import type { Character } from '../types/Character';

type CharacterCardProps = {
  character: Character;
};

export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <article className="character-card">
      <img src={character.image} alt={character.name} loading="lazy" />

      <div className="character-card-content">
        <h2>{character.name}</h2>

        <p className="character-status" data-status={character.status}>
          {character.status}
        </p>

        <p>{character.species}</p>
      </div>
    </article>
  );
}
