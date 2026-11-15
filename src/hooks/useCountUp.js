import { useState, useEffect } from 'react';

/**
 * Custom hook to smoothly animate a number count-up.
 * Respects prefers-reduced-motion.
 *
 * @param {number} target The end number
 * @param {boolean} start Whether to start counting
 * @param {number} duration Duration in ms (default 1600ms)
 * @returns {number} The current count
 */
export function useCountUp(target, start = false, duration = 1600) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    if (typeof window !== 'undefined' && window.matchMedia) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        setCount(target);
        return;
      }
    }

    let startTime = null;
    let animationFrameId;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Apple fluid easeOutExpo: 1 - Math.pow(2, -10 * progress)
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(easeProgress * target);
      setCount(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [target, start, duration]);

  return count;
}

export default useCountUp;
