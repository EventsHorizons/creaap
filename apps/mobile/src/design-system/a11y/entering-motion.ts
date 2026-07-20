import {
  FadeIn,
  FadeInDown,
  FadeInUp,
  SlideInDown,
  SlideInUp,
  ZoomIn,
  type BaseAnimationBuilder,
} from 'react-native-reanimated';
import { useExperience } from '@shared/hooks/useExperience';

function disabledEntering(
  reduceMotion: boolean,
  enteringMs: number,
): boolean {
  return reduceMotion || enteringMs === 0;
}

export function useEnteringFade(duration = 180): BaseAnimationBuilder | undefined {
  const { reduceMotion, preset } = useExperience();
  if (disabledEntering(reduceMotion, preset.enteringMs)) return undefined;
  return FadeIn.duration(duration);
}

export function useEnteringFadeDown(delay = 0): BaseAnimationBuilder | undefined {
  const { reduceMotion, preset } = useExperience();
  if (disabledEntering(reduceMotion, preset.enteringMs)) return undefined;
  const anim = FadeInDown.duration(preset.enteringMs);
  return delay > 0 ? anim.delay(delay) : anim;
}

export function useEnteringFadeUp(delay = 0): BaseAnimationBuilder | undefined {
  const { reduceMotion, preset } = useExperience();
  if (disabledEntering(reduceMotion, preset.enteringMs)) return undefined;
  const anim = FadeInUp.duration(preset.enteringMs);
  return delay > 0 ? anim.delay(delay) : anim;
}

export function useEnteringSlideDown(duration = 240): BaseAnimationBuilder | undefined {
  const { reduceMotion, preset } = useExperience();
  if (disabledEntering(reduceMotion, preset.enteringMs)) return undefined;
  return SlideInDown.duration(duration);
}

export function useEnteringSlideUp(duration = 260): BaseAnimationBuilder | undefined {
  const { reduceMotion, preset } = useExperience();
  if (disabledEntering(reduceMotion, preset.enteringMs)) return undefined;
  return SlideInUp.duration(duration);
}

export function useEnteringZoomIn(duration = 400): BaseAnimationBuilder | undefined {
  const { reduceMotion, preset } = useExperience();
  if (disabledEntering(reduceMotion, preset.enteringMs)) return undefined;
  return ZoomIn.duration(duration);
}

/** Modal / sheet pair — backdrop fade + sheet slide */
export function useModalEntering(options?: { sheetDuration?: number; backdropDuration?: number }) {
  const { reduceMotion, preset } = useExperience();
  const sheetDuration = options?.sheetDuration ?? Math.max(preset.enteringMs, 220);
  const backdropDuration = options?.backdropDuration ?? 180;

  if (disabledEntering(reduceMotion, preset.enteringMs)) {
    return { backdrop: undefined, sheet: undefined };
  }

  return {
    backdrop: FadeIn.duration(backdropDuration),
    sheet: SlideInDown.duration(sheetDuration),
  };
}

export function useModalEnteringUp(options?: { sheetDuration?: number; backdropDuration?: number }) {
  const { reduceMotion, preset } = useExperience();
  const sheetDuration = options?.sheetDuration ?? Math.max(preset.enteringMs, 260);
  const backdropDuration = options?.backdropDuration ?? 180;

  if (disabledEntering(reduceMotion, preset.enteringMs)) {
    return { backdrop: undefined, sheet: undefined };
  }

  return {
    backdrop: FadeIn.duration(backdropDuration),
    sheet: SlideInUp.duration(sheetDuration),
  };
}
