import { useEffect, useRef } from 'react';
import { useMotionAllowed } from './use-motion-allowed';

export function useViewportEntrance<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const motionAllowed = useMotionAllowed();

  useEffect(() => {
    const element = ref.current;
    if (!element || !motionAllowed || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .2) return;
      element.dataset.entrance = 'playing';
      observer.disconnect();
    }, { threshold: .2 });

    element.dataset.entrance = 'waiting';
    observer.observe(element);

    return () => {
      observer.disconnect();
      delete element.dataset.entrance;
    };
  }, [motionAllowed]);

  return ref;
}
