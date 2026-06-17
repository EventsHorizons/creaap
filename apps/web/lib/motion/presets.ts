import type { Variants, Transition } from 'framer-motion';
import { MOTION_LIFT, MOTION_SPRING, MOTION_TWEEN, MOTION_TRANSITION } from './config';

const spring = MOTION_SPRING satisfies Transition;
const tween = MOTION_TWEEN satisfies Transition;

/* ─── Hover & Press ─── */

export const hoverLiftVariants: Variants = {
  rest: { scale: 1, y: 0 },
  hover: { scale: MOTION_LIFT.hoverScale, y: MOTION_LIFT.hoverY },
  tap: { scale: MOTION_LIFT.pressScale, y: 0 },
};

export const pressScaleVariants: Variants = {
  rest: { scale: 1 },
  tap: { scale: MOTION_LIFT.pressScale },
};

/* ─── Card ─── */

export const cardVariants: Variants = {
  hidden: { opacity: 0, y: MOTION_LIFT.cardEnterY, scale: 0.99 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: spring,
  },
  exit: { opacity: 0, y: MOTION_LIFT.cardEnterY / 2, transition: tween },
  hover: { y: MOTION_LIFT.hoverY, transition: spring },
};

/* ─── Modal ─── */

export const modalBackdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: tween },
  exit: { opacity: 0, transition: { ...tween, duration: 0.22 } },
};

export const modalPanelVariants: Variants = {
  hidden: { opacity: 0, y: MOTION_LIFT.modalEnterY, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: spring,
  },
  exit: {
    opacity: 0,
    y: MOTION_LIFT.modalEnterY,
    scale: 0.98,
    transition: tween,
  },
};

/* ─── Navigation ─── */

export const navItemVariants: Variants = {
  rest: { x: 0, opacity: 0.72 },
  hover: { x: MOTION_LIFT.navSlideX, opacity: 1 },
  active: { x: MOTION_LIFT.navSlideX, opacity: 1 },
};

export const navUnderlineVariants: Variants = {
  rest: { scaleX: 0, opacity: 0 },
  hover: { scaleX: 1, opacity: 1 },
  active: { scaleX: 1, opacity: 1 },
};

/* ─── Page transitions ─── */

export const pageVariants: Variants = {
  hidden: { opacity: 0, y: MOTION_LIFT.pageEnterY },
  enter: { opacity: 1, y: 0, transition: spring },
  exit: { opacity: 0, y: -MOTION_LIFT.pageEnterY / 2, transition: tween },
};

/* ─── Tooltip ─── */

export const tooltipVariants: Variants = {
  hidden: { opacity: 0, y: MOTION_LIFT.tooltipEnterY, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: spring },
  exit: { opacity: 0, y: MOTION_LIFT.tooltipEnterY / 2, transition: tween },
};

/* ─── Floating ─── */

export const floatVariants: Variants = {
  initial: { y: 0 },
  animate: {
    y: [-MOTION_LIFT.floatAmplitude, MOTION_LIFT.floatAmplitude, -MOTION_LIFT.floatAmplitude],
    transition: {
      duration: 4,
      ease: 'easeInOut',
      repeat: Infinity,
    },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: MOTION_LIFT.cardEnterY },
  visible: { opacity: 1, y: 0, transition: spring },
};

/** @deprecated Use hoverLiftVariants — kept for button backward compat */
export const BUTTON_MOTION = {
  rest: { scale: 1, y: 0 },
  hover: { scale: MOTION_LIFT.hoverScale, y: MOTION_LIFT.hoverY },
  tap: { scale: MOTION_LIFT.pressScale, y: 0 },
  transition: MOTION_SPRING,
};

export { MOTION_TRANSITION, MOTION_SPRING, MOTION_TWEEN };
