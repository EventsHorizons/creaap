import type { ReactNode } from 'react';

export type AsyncScreenStatus = 'loading' | 'error' | 'empty' | 'ready';

interface AsyncScreenBodyProps {
  status: AsyncScreenStatus;
  loading: ReactNode;
  error: ReactNode;
  empty: ReactNode;
  children: ReactNode;
}

/**
 * Early-return compartido para pantallas async.
 * No impone layout — solo unifica el orden loading → error → empty → ready.
 */
export function AsyncScreenBody({
  status,
  loading,
  error,
  empty,
  children,
}: AsyncScreenBodyProps) {
  if (status === 'loading') return <>{loading}</>;
  if (status === 'error') return <>{error}</>;
  if (status === 'empty') return <>{empty}</>;
  return <>{children}</>;
}
