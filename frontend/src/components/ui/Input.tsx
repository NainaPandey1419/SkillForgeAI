import type { InputHTMLAttributes } from 'react';
import { themeColors } from '@/theme/colors';
import { cn } from '@/utils/cn';

export const Input = ({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className={cn('h-11 w-full rounded-xl border px-3 text-sm outline-none transition placeholder:text-midnight-muted focus:border-midnight-border/30 focus:ring-2 focus:ring-midnight-border/10', themeColors.border, themeColors.elevated, themeColors.primaryText, className)}
    {...props}
  />
);
