'use client';

import { useCountdown } from '@/hooks/use-countdown';
import { formatCountdown } from '@/lib/utils/format';
import { cn } from '@/lib/utils/cn';

interface CountdownProps {
  targetDate: string | null;
  className?: string;
}

export function Countdown({ targetDate, className }: CountdownProps) {
  const { h, m, s, isPast, totalSeconds } = useCountdown(targetDate);

  if (!targetDate) {
    return (
      <span className={cn('font-mono text-2xl text-chronos-muted', className)}>
        --:--:--
      </span>
    );
  }

  const isUrgent = !isPast && totalSeconds < 300; // 5분 이내
  const isSoon = !isPast && totalSeconds < 900;   // 15분 이내

  return (
    <span
      className={cn(
        'font-mono text-2xl font-bold tabular-nums',
        {
          'text-red-400 animate-pulse-urgent': isPast,
          'text-red-400': isUrgent && !isPast,
          'text-orange-400': isSoon && !isUrgent,
          'text-chronos-green': !isPast && !isSoon,
        },
        className,
      )}
    >
      {formatCountdown(h, m, s, isPast)}
    </span>
  );
}
