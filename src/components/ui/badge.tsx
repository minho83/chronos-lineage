import { cn } from '@/lib/utils/cn';
import { HTMLAttributes } from 'react';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'muted';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        {
          'bg-chronos-gold/20 text-chronos-gold': variant === 'default',
          'bg-green-500/20 text-green-400': variant === 'success',
          'bg-orange-500/20 text-orange-400': variant === 'warning',
          'bg-red-500/20 text-red-400': variant === 'danger',
          'bg-gray-500/20 text-gray-400': variant === 'muted',
        },
        className,
      )}
      {...props}
    />
  );
}
