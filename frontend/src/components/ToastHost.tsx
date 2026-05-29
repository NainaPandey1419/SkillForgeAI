import { X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { dismissToast } from '@/features/ui/uiSlice';

export const ToastHost = () => {
  const dispatch = useAppDispatch();
  const toasts = useAppSelector((state) => state.ui.toasts);
  return (
    <div className="fixed right-4 top-4 z-50 flex w-80 flex-col gap-3">
      {toasts.map((toast) => (
        <div key={toast.id} className="rounded-2xl border border-midnight-border/10 bg-midnight-elevated p-4 shadow-subtle">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-midnight-primary">{toast.title}</p>
              {toast.description && <p className="mt-1 text-sm text-midnight-muted">{toast.description}</p>}
            </div>
            <button aria-label="Dismiss toast" onClick={() => dispatch(dismissToast(toast.id))}>
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
