import { create } from 'zustand';

type FeedbackKind = 'success' | 'neutral';

type FeedbackState = {
  message: string | null;
  kind: FeedbackKind;
  show: (message: string, kind?: FeedbackKind) => void;
  hide: () => void;
};

let hideTimer: ReturnType<typeof setTimeout> | null = null;

export const useInteractionFeedbackStore = create<FeedbackState>((set) => ({
  message: null,
  kind: 'success',
  show: (message, kind = 'success') => {
    if (hideTimer) clearTimeout(hideTimer);
    set({ message, kind });
    hideTimer = setTimeout(() => {
      set({ message: null });
      hideTimer = null;
    }, 2200);
  },
  hide: () => {
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = null;
    set({ message: null });
  },
}));

export function showInteractionFeedback(message: string, kind: FeedbackKind = 'success') {
  useInteractionFeedbackStore.getState().show(message, kind);
}
