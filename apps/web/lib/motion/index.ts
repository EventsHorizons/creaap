export {
  MOTION_DURATION,
  MOTION_DURATION_MS,
  MOTION_EASE,
  MOTION_EASE_CSS,
  MOTION_SPRING,
  MOTION_TWEEN,
  MOTION_TRANSITION,
  MOTION_LIFT,
  MOTION_GLOW,
} from './config';

export {
  hoverLiftVariants,
  pressScaleVariants,
  cardVariants,
  modalBackdropVariants,
  modalPanelVariants,
  navItemVariants,
  navUnderlineVariants,
  pageVariants,
  tooltipVariants,
  floatVariants,
  staggerContainerVariants,
  staggerItemVariants,
  BUTTON_MOTION,
} from './presets';

export {
  motionOneSpring,
  motionOneTween,
  animateHoverLift,
  animatePressScale,
  animateReset,
  animateFadeIn,
  animateFadeUp,
  animateGlow,
} from './motion-one';

export {
  MAGNETIC_SPRING,
  MAGNETIC_MAX_OFFSET,
  MAGNETIC_FACTOR,
  MAGNETIC_RANGE,
  MAGNETIC_SCALE_MAX,
  MAGNETIC_BRIGHTNESS_MAX,
  MAGNETIC_SHADOW,
  computeMagneticOffset,
  clampMagnetic,
} from './magnetic';
export type { MagneticPoint } from './magnetic';
