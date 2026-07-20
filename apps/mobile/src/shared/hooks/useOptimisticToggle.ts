import { useCallback, useEffect, useState } from 'react';

interface UseOptimisticToggleOptions {
  initial: boolean;
  /** Called after optimistic update; throw or reject to roll back. */
  onToggle: (next: boolean) => void | Promise<void>;
}

/** Optimistic boolean toggle with rollback when `onToggle` fails. */
export function useOptimisticToggle({ initial, onToggle }: UseOptimisticToggleOptions) {
  const [active, setActive] = useState(initial);

  useEffect(() => {
    setActive(initial);
  }, [initial]);

  const toggle = useCallback(async () => {
    const prev = active;
    const next = !prev;
    setActive(next);
    try {
      await onToggle(next);
    } catch {
      setActive(prev);
    }
  }, [active, onToggle]);

  const setWithRollback = useCallback(
    async (next: boolean) => {
      const prev = active;
      setActive(next);
      try {
        await onToggle(next);
      } catch {
        setActive(prev);
      }
    },
    [active, onToggle],
  );

  return { active, setActive, toggle, setWithRollback };
}
