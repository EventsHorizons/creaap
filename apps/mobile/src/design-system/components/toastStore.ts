import { create } from 'zustand';

export type ToastVariant = 'default' | 'success' | 'error';

interface ToastState {
  message: string | null;
  variant: ToastVariant;
  show: (message: string, variant?: ToastVariant) => void;
  hide: () => void;
}

let timer: ReturnType<typeof setTimeout> | null = null;

export const useToastStore = create<ToastState>((set) => ({
  message: null,
  variant: 'default',
  show: (message, variant = 'default') => {
    if (timer) clearTimeout(timer);
    set({ message, variant });
    timer = setTimeout(() => {
      set({ message: null });
      timer = null;
    }, 2800);
  },
  hide: () => {
    if (timer) clearTimeout(timer);
    timer = null;
    set({ message: null });
  },
}));

export function showToast(message: string, variant: ToastVariant = 'default') {
  useToastStore.getState().show(message, variant);
}
