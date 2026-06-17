/**
 * Motion One — imperative animations for DOM elements
 * Same physics as Framer Motion presets
 */

import { animate } from 'motion';
import { MOTION_DURATION, MOTION_EASE, MOTION_LIFT } from './config';

export const motionOneSpring = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 25,
  mass: 0.8,
};

export const motionOneTween = {
  duration: MOTION_DURATION,
  ease: MOTION_EASE,
};

export function animateHoverLift(element: Element) {
  return animate(
    element,
    { transform: `translateY(${MOTION_LIFT.hoverY}px) scale(${MOTION_LIFT.hoverScale})` },
    motionOneSpring,
  );
}

export function animatePressScale(element: Element) {
  return animate(
    element,
    { transform: `scale(${MOTION_LIFT.pressScale})` },
    motionOneSpring,
  );
}

export function animateReset(element: Element) {
  return animate(element, { transform: 'translateY(0px) scale(1)' }, motionOneSpring);
}

export function animateFadeIn(element: Element) {
  return animate(element, { opacity: [0, 1] }, motionOneTween);
}

export function animateFadeUp(element: Element, offsetY = MOTION_LIFT.cardEnterY) {
  return animate(
    element,
    { opacity: [0, 1], transform: [`translateY(${offsetY}px)`, 'translateY(0px)'] },
    motionOneSpring,
  );
}

export function animateGlow(element: HTMLElement, active: boolean) {
  element.style.boxShadow = active
    ? 'var(--motion-glow-hover)'
    : 'var(--motion-glow-rest)';
}
