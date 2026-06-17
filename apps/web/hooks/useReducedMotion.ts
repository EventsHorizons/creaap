'use client';

import { useEffect, useState } from 'react';
import { MOTION_SPRING } from '@/lib/motion';
import { useInteractiveMotion } from '@/hooks/useMotionProps';

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

export function useButtonMotion(disabled?: boolean) {
  const interactive = useInteractiveMotion(disabled);
  return {
    ...interactive,
    transition: MOTION_SPRING,
  };
}
