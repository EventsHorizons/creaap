'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION_SPRING } from '@/lib/motion';

const MotionContext = createContext({ reduced: false });

export function MotionProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <MotionContext.Provider value={{ reduced }}>
      <MotionConfig reducedMotion={reduced ? 'always' : 'never'} transition={MOTION_SPRING}>
        {children}
      </MotionConfig>
    </MotionContext.Provider>
  );
}

export function useMotionContext() {
  return useContext(MotionContext);
}
