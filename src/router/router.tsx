import { createBrowserRouter } from 'react-router';

import RootLayout from '../layouts/RootLayout';
import CatalogPage, { catalogLoader } from '../pages/CatalogPage';
import AboutPage from '../pages/AboutPage';
import NotFoundPage from '../pages/NotFoundPage';
import CharacterDetails, {
  CharacterDetailsErrorBoundary,
  characterLoader,
} from '../components/CharacterDetails';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        path: '/',
        Component: CatalogPage,
        loader: catalogLoader,
        children: [
          {
            path: 'character/:id',
            Component: CharacterDetails,
            loader: characterLoader,
            ErrorBoundary: CharacterDetailsErrorBoundary,
          },
        ],
      },
      {
        path: '/about',
        Component: AboutPage,
      },
      {
        path: '*',
        Component: NotFoundPage,
      },
    ],
  },
]);
