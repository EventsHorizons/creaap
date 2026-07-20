import { useEffect, useRef } from 'react';
import { RegisterFlow } from '@features/authentication/presentation/components/register';
import { useRegisterDraftStore } from '@features/authentication/infrastructure/state/registerDraftStore';

export default function OnboardingScreen() {
  const { hydrated, hydrate, step, setStep } = useRegisterDraftStore();
  const initialBump = useRef(false);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (hydrated && !initialBump.current && step < 3) {
      initialBump.current = true;
      setStep(3);
    }
  }, [hydrated, step, setStep]);

  return <RegisterFlow minStep={2} maxStep={5} />;
}
