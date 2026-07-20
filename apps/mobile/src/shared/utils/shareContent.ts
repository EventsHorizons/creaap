import { Share, Platform } from 'react-native';
import { fireInteractionHaptic } from '@features/social/domain/interaction-rules';
import { showInteractionFeedback } from '@shared/feedback/interactionFeedbackStore';

export type ShareContentOptions = {
  title: string;
  url: string;
  /** Called after native share sheet closes (optional analytics). */
  onComplete?: () => void;
};

function buildShareMessage(title: string, url: string) {
  if (Platform.OS === 'ios') return title;
  return `${title}\n${url}`;
}

export async function shareContent({ title, url, onComplete }: ShareContentOptions) {
  await fireInteractionHaptic('share');

  try {
    const result = await Share.share({
      message: buildShareMessage(title, url),
      url: Platform.OS === 'ios' ? url : undefined,
    });

    if (result.action === Share.sharedAction) {
      showInteractionFeedback('Compartido');
    }

    onComplete?.();
  } catch {
    // user dismissed share sheet
  }
}
