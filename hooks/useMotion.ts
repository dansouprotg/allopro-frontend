import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated } from 'react-native';
import { MOTION } from '../constants/theme';

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((val) => {
        if (mounted) setReduced(Boolean(val));
      })
      .catch(() => {});

    const sub = AccessibilityInfo.addEventListener?.('reduceMotionChanged', (val) => {
      if (mounted) setReduced(Boolean(val));
    });

    return () => {
      mounted = false;
      sub?.remove?.();
    };
  }, []);

  return reduced;
}

export function usePressScale(targetScale = 0.97) {
  const scale = useRef(new Animated.Value(1)).current;
  const reduced = useReducedMotion();

  const onPressIn = () => {
    if (reduced) return;
    Animated.spring(scale, {
      toValue: targetScale,
      useNativeDriver: true,
      speed: 28,
      bounciness: 4,
    }).start();
  };

  const onPressOut = () => {
    if (reduced) return;
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 24,
      bounciness: 6,
    }).start();
  };

  return { scale, onPressIn, onPressOut };
}

export function useFadeUp(delay = 0, distance = 14) {
  const reduced = useReducedMotion();
  const opacity = useRef(new Animated.Value(reduced ? 1 : 0)).current;
  const translateY = useRef(new Animated.Value(reduced ? 0 : distance)).current;

  useEffect(() => {
    if (reduced) {
      opacity.setValue(1);
      translateY.setValue(0);
      return;
    }

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: MOTION.base,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: MOTION.base,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, [reduced, delay]);

  return { opacity, transform: [{ translateY }] };
}
