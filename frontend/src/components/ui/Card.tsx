import type { PropsWithChildren } from 'react';
import { themeColors } from '@/theme/colors';
import { cn } from '@/utils/cn';

export const Card = ({ children, className }: PropsWithChildren<{ className?: string }>) => (
  <div className={cn('rounded-2xl border p-6', themeColors.border, themeColors.surface, className)}>{children}</div>
);
