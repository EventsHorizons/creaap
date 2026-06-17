import { RequireAuth } from '@/components/auth/RequireAuth';
import { SearchScreenContent } from '@/components/search/SearchScreenContent';

export default function SearchScreen() {
  return (
    <RequireAuth>
      <SearchScreenContent showBack />
    </RequireAuth>
  );
}
