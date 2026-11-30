import React from 'react';
import { cn } from '../common/utils';

type BadgeVariant = 'default' | 'secondary' | 'accent' | 'destructive' | 'outline' | 'success' | 'warning';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: React.ReactNode;
  className?: string;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ variant = 'default', size = 'md', children, className }, ref) => {
    const variants = {
      default: 'bg-slate-100 text-slate-800 border-slate-200',
      secondary: 'bg-secondary text-white border-secondary',
      accent: 'bg-primary text-white border-primary',
      destructive: 'bg-red-100 text-red-800 border-red-200',
      outline: 'border border-slate-300 bg-transparent text-slate-700',
      success: 'bg-green-100 text-green-800 border-green-200',
      warning: 'bg-amber-100 text-amber-800 border-amber-200',
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-2.5 py-1 text-sm',
      lg: 'px-3 py-1.5 text-base',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-full font-medium',
          variants[variant],
          sizes[size],
          className
        )}
      >
        {children}
      </div>
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };