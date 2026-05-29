import type { ReactNode } from 'react';

export const EmptyState = ({ icon, title, description }: { icon: ReactNode; title: string; description: string }) => (
  <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-midnight-border/20 bg-midnight-surface p-8 text-center">
    <div className="mb-3 text-midnight-muted">{icon}</div>
    <h3 className="font-heading text-base font-semibold text-midnight-primary">{title}</h3>
    <p className="mt-1 max-w-sm text-sm text-midnight-muted">{description}</p>
  </div>
);
