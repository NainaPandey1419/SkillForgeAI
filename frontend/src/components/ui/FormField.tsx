import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type FormFieldProps = {
  label: string;
  error?: string;
  children: ReactNode;
  className?: string;
};

export const FormField = ({ label, error, children, className }: FormFieldProps) => (
  <label className={cn('block space-y-2 text-sm text-midnight-secondary', className)}>
    <span>{label}</span>
    {children}
    {error && <span className="block text-xs font-medium text-red-500">{error}</span>}
  </label>
);
