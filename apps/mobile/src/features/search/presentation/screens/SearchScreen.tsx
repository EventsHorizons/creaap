import { RequireAuth } from '@features/authentication/presentation/components/RequireAuth';
import { SearchScreenContent } from '@features/search/presentation/components/SearchScreenContent';

export default function SearchScreen() {
  return (
    <RequireAuth>
      <SearchScreenContent showBack />
    </RequireAuth>
  );
}
