import type { LoaderFunctionArgs } from 'react-router';
import { getCharacterById } from '../api/characters';

export function characterLoader({ request, params }: LoaderFunctionArgs) {
  const id = params.id;
  if (!id || !/^[1-9]\d*$/u.test(id)) {
    throw new Response('Character not found', {
      status: 404,
    });
  }
  return getCharacterById(id, request.signal);
}
