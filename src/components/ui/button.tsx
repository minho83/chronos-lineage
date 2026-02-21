import { cn } from '@/lib/utils/cn';
import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none',
          {
            'bg-chronos-gold hover:bg-chronos-gold-light text-chronos-bg hover:shadow-lg hover:shadow-chronos-gold/20':
              variant === 'primary',
            'bg-chronos-card hover:bg-chronos-card-hover border border-chronos-border text-gray-200':
              variant === 'secondary',
            'hover:bg-white/5 text-gray-300 hover:text-white':
              variant === 'ghost',
            'bg-red-600 hover:bg-red-700 text-white':
              variant === 'destructive',
          },
          {
            'px-3 py-1.5 text-sm': size === 'sm',
            'px-5 py-2.5 text-sm': size === 'md',
            'px-6 py-3 text-base': size === 'lg',
          },
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
export { Button };
