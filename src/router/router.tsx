import { createBrowserRouter } from 'react-router';

import RootLayout from '../layouts/RootLayout';
import CatalogPage from '../pages/Catalog/CatalogPage';
import { catalogLoader } from '../loaders/catalogLoader';
import AboutPage from '../pages/About/AboutPage';
import NotFoundPage from '../pages/NotFound/NotFoundPage';
import CharacterDetails, {
  CharacterDetailsErrorBoundary,
} from '../components/CharacterDetails/CharacterDetails';
import { CatalogFallback } from '../components/CatalogFallback';
import { characterLoader } from '../loaders/characterLoader';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        path: '/',
        Component: CatalogPage,
        loader: catalogLoader,
        HydrateFallback: CatalogFallback,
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
