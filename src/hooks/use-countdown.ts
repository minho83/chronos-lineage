'use client';

import { useState, useEffect, useRef } from 'react';

interface CountdownDisplay {
  h: number;
  m: number;
  s: number;
  isPast: boolean;
  totalSeconds: number;
}

export function useCountdown(targetDate: Date | string | null): CountdownDisplay {
  const [display, setDisplay] = useState<CountdownDisplay>({
    h: 0, m: 0, s: 0, isPast: false, totalSeconds: 0,
  });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!targetDate) {
      setDisplay({ h: 0, m: 0, s: 0, isPast: false, totalSeconds: 0 });
      return;
    }

    const target = typeof targetDate === 'string' ? new Date(targetDate) : targetDate;
    let lastSecond = -1;

    const tick = () => {
      const now = Date.now();
      const diff = target.getTime() - now;
      const currentSecond = Math.floor(Math.abs(diff) / 1000);

      if (currentSecond !== lastSecond) {
        lastSecond = currentSecond;
        const absDiff = Math.abs(diff);
        setDisplay({
          h: Math.floor(absDiff / 3_600_000),
          m: Math.floor((absDiff % 3_600_000) / 60_000),
          s: Math.floor((absDiff % 60_000) / 1000),
          isPast: diff < 0,
          totalSeconds: Math.floor(absDiff / 1000),
        });
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [targetDate]);

  return display;
}
