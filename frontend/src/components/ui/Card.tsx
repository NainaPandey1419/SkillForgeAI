import type { PropsWithChildren } from 'react';
import { cn } from '@/utils/cn';

export const Card = ({ children, className }: PropsWithChildren<{ className?: string }>) => (
  <div className={cn('rounded-2xl border border-midnight-border/10 bg-midnight-surface p-6', className)}>{children}</div>
);
