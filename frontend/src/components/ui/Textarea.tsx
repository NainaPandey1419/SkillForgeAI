import type { TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export const Textarea = ({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea
    className={cn('min-h-32 w-full rounded-xl border border-midnight-border/10 bg-midnight-elevated p-3 text-sm text-midnight-primary outline-none transition placeholder:text-midnight-muted focus:border-midnight-border/30 focus:ring-2 focus:ring-midnight-border/10', className)}
    {...props}
  />
);
