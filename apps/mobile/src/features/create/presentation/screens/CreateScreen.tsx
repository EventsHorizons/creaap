import { RequireAuth } from '@features/authentication/presentation/components/RequireAuth';
import { CreateFlow } from '@features/create/presentation/components/CreateFlow';

export default function CreateScreen() {
  return (
    <RequireAuth>
      <CreateFlow />
    </RequireAuth>
  );
}
