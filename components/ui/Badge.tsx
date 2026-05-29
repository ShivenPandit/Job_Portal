import { cn } from '@/lib/utils';

interface BadgeProps {
  variant?: 'primary' | 'violet' | 'blue' | 'success' | 'warning' | 'error' | 'ghost' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
  children: React.ReactNode;
  dot?: boolean;
}

export function Badge({ variant = 'ghost', size = 'md', className, children, dot }: BadgeProps) {
  const variants = {
    primary: 'bg-brand-indigo/15 text-brand-indigo border-brand-indigo/20',
    violet: 'bg-brand-violet/15 text-brand-violet border-brand-violet/20',
    blue: 'bg-brand-blue/15 text-brand-blue border-brand-blue/20',
    success: 'bg-success/15 text-success border-success/20',
    warning: 'bg-warning/15 text-warning border-warning/20',
    error: 'bg-error/15 text-error border-error/20',
    ghost: 'bg-bg-elevated text-text-secondary border-border-default',
    outline: 'bg-transparent text-text-secondary border-border-strong',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-0.5 text-xs',
  };

  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full font-medium border', variants[variant], sizes[size], className)}>
      {dot && (
        <span className={cn('w-1.5 h-1.5 rounded-full', {
          'bg-brand-indigo': variant === 'primary',
          'bg-brand-violet': variant === 'violet',
          'bg-brand-blue': variant === 'blue',
          'bg-success': variant === 'success',
          'bg-warning': variant === 'warning',
          'bg-error': variant === 'error',
          'bg-text-muted': variant === 'ghost' || variant === 'outline',
        })} />
      )}
      {children}
    </span>
  );
}
