import { useCallback, useRef } from 'react';
import { Platform, type ViewStyle } from 'react-native';
import { withSpring, runOnJS, type SharedValue } from 'react-native-reanimated';

interface WebCardGestureOptions {
  enabled: boolean;
  translateX: SharedValue<number>;
  translateY: SharedValue<number>;
  threshold: number;
  screenWidth: number;
  onSwipeRight: () => void;
  onSwipeLeft: () => void;
  onTap: () => void;
  onLongPress: () => void;
  onLikeHaptic: () => void;
  onInterestHaptic: () => void;
  /** When true, card springs back after horizontal swipe (vertical feed). */
  resetAfterSwipe?: boolean;
}

type PointerLike = {
  nativeEvent: {
    pageX: number;
    pageY: number;
  };
  target?: EventTarget | null;
};

/** Ignore card-level tap when the user pressed an isolated action control. */
function shouldIgnoreCardTap(e: PointerLike): boolean {
  const target = e.target;
  if (!target || typeof (target as Element).closest !== 'function') return false;
  const el = target as Element;
  return Boolean(
    el.closest('[data-creaap-card-action]') ||
    el.closest('[data-creaap-card-identity]'),
  );
}

/** Web-only pan/tap/long-press without GestureDetector (avoids findDOMNode). */
export function useWebCardGesture({
  enabled,
  translateX,
  translateY,
  threshold,
  screenWidth,
  onSwipeRight,
  onSwipeLeft,
  onTap,
  onLongPress,
  onLikeHaptic,
  onInterestHaptic,
  resetAfterSwipe = false,
}: WebCardGestureOptions) {
  const start = useRef({ x: 0, y: 0, time: 0 });
  const dragging = useRef(false);
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearLongPress = useCallback(() => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  }, []);

  const resetPosition = useCallback(() => {
    translateX.value = withSpring(0);
    translateY.value = withSpring(0);
  }, [translateX, translateY]);

  const finishSwipe = useCallback(
    (dx: number) => {
      if (dx > threshold) {
        if (resetAfterSwipe) {
          runOnJS(onLikeHaptic)();
          runOnJS(onSwipeRight)();
          resetPosition();
        } else {
          translateX.value = withSpring(screenWidth * 1.15, {}, () => {
            runOnJS(onLikeHaptic)();
            runOnJS(onSwipeRight)();
          });
        }
      } else if (dx < -threshold) {
        if (resetAfterSwipe) {
          runOnJS(onInterestHaptic)();
          runOnJS(onSwipeLeft)();
          resetPosition();
        } else {
          translateX.value = withSpring(-screenWidth * 1.15, {}, () => {
            runOnJS(onInterestHaptic)();
            runOnJS(onSwipeLeft)();
          });
        }
      } else {
        resetPosition();
      }
    },
    [
      threshold,
      screenWidth,
      translateX,
      onLikeHaptic,
      onSwipeRight,
      onInterestHaptic,
      onSwipeLeft,
      resetPosition,
      resetAfterSwipe,
    ],
  );

  const onPointerDown = useCallback(
    (e: PointerLike) => {
      if (!enabled || shouldIgnoreCardTap(e)) return;
      start.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY, time: Date.now() };
      dragging.current = false;
      clearLongPress();
      longPressTimer.current = setTimeout(() => {
        if (!dragging.current) onLongPress();
      }, 400);
    },
    [enabled, clearLongPress, onLongPress],
  );

  const onPointerMove = useCallback(
    (e: PointerLike) => {
      if (!enabled) return;
      const dx = e.nativeEvent.pageX - start.current.x;
      const dy = e.nativeEvent.pageY - start.current.y;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        dragging.current = true;
        clearLongPress();
        translateX.value = dx;
        translateY.value = dy * 0.08;
      }
    },
    [enabled, clearLongPress, translateX, translateY],
  );

  const onPointerUp = useCallback(
    (e: PointerLike) => {
      if (!enabled) return;
      clearLongPress();
      if (shouldIgnoreCardTap(e)) {
        dragging.current = false;
        resetPosition();
        return;
      }
      const dx = e.nativeEvent.pageX - start.current.x;
      const elapsed = Date.now() - start.current.time;

      if (!dragging.current && elapsed < 280) {
        onTap();
        return;
      }

      finishSwipe(dx);
    },
    [enabled, clearLongPress, finishSwipe, onTap, resetPosition],
  );

  if (!enabled || Platform.OS !== 'web') {
    return { pointerProps: {}, pointerStyle: undefined };
  }

  return {
    pointerProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
    },
    pointerStyle: {
      touchAction: 'none',
      userSelect: 'none',
      cursor: 'grab',
    } as unknown as ViewStyle,
  };
}
