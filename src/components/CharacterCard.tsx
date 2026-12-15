import type { Character } from '../types/Character';

type CharacterCardProps = {
  character: Character;
};

export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <article>
      <h2>{character.name}</h2>
      <p>{character.status}</p>
      <p>{character.species}</p>
      <img src={character.image} alt={character.name} />
    </article>
  );
}
