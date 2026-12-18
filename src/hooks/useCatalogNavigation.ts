import { matchPath, useLocation, useMatch, useNavigation } from 'react-router';

export function useCatalogNavigation() {
  const navigation = useNavigation();
  const location = useLocation();
  const isDetailsOpen = useMatch('/character/:id') !== null;
  const isLoading = navigation.state === 'loading';

  const nextLocation = navigation.location;
  const isQueryChanged = nextLocation?.search !== location.search;
  const isPathChanged = nextLocation?.pathname !== location.pathname;

  const isNextDetails =
    nextLocation !== undefined && matchPath('/character/:id', nextLocation.pathname) !== null;

  const isNextCatalog = nextLocation?.pathname === '/' || isNextDetails;
  const isCatalogLoading = isLoading && isNextCatalog && (isQueryChanged || !isPathChanged);
  const isDetailsLoading = isLoading && isNextDetails;

  const showDetailsPanel = isDetailsOpen || isDetailsLoading;

  return {
    isCatalogLoading,
    isDetailsLoading,
    showDetailsPanel,
  };
}
