import { useEffect, useState } from 'react';

export function useCountUp(target: number, duration = 2000, startOnMount = true) {
  const [count, setCount] = useState(0);
  const [shouldStart, setShouldStart] = useState(startOnMount);

  useEffect(() => {
    if (!shouldStart) return;
    let startTime: number | null = null;
    let rafId: number;
    function step(timestamp: number) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) rafId = requestAnimationFrame(step);
      else setCount(target);
    }
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration, shouldStart]);

  return { count, start: () => setShouldStart(true) };
}
