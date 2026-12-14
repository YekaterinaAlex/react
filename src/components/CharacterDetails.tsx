import { useParams } from 'react-router';

export default function CharacterDetails() {
  const { id } = useParams();

  return (
    <>
      <h2> Character Details</h2>
      <p>{id}</p>
    </>
  );
}
