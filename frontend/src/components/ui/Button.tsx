import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';
import { Loader2 } from 'lucide-react';
import { themeColors } from '@/theme/colors';
import { cn } from '@/utils/cn';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost'; loading?: boolean };

export const Button = ({ children, className, variant = 'primary', loading, ...props }: PropsWithChildren<Props>) => (
  <button
    className={cn(
      'inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-midnight-border/20 disabled:cursor-not-allowed disabled:opacity-60',
      variant === 'primary' && 'bg-midnight-primary text-midnight-bg hover:bg-midnight-secondary',
      variant === 'secondary' && cn('border hover:bg-midnight-elevated', themeColors.border, themeColors.surface, themeColors.primaryText),
      variant === 'ghost' && 'text-midnight-muted hover:bg-midnight-surface hover:text-midnight-primary',
      className
    )}
    {...props}
  >
    {loading && <Loader2 className="h-4 w-4 animate-spin" />}
    {children}
  </button>
);
