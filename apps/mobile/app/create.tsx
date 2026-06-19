import { RequireAuth } from '@/components/auth/RequireAuth';
import { CreateFlow } from '@/components/create/CreateFlow';

export default function CreateScreen() {
  return (
    <RequireAuth>
      <CreateFlow />
    </RequireAuth>
  );
}
