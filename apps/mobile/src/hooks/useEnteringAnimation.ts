import { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useExperience } from '@/hooks/useExperience';

export function useEnteringFade(delay = 0) {
  const { reduceMotion, preset } = useExperience();
  if (reduceMotion || preset.enteringMs === 0) return undefined;
  return delay > 0 ? FadeIn.duration(preset.enteringMs).delay(delay) : FadeIn.duration(preset.enteringMs);
}

export function useEnteringFadeDown(delay = 0) {
  const { reduceMotion, preset } = useExperience();
  if (reduceMotion || preset.enteringMs === 0) return undefined;
  return delay > 0
    ? FadeInDown.duration(preset.enteringMs).delay(delay)
    : FadeInDown.duration(preset.enteringMs);
}
