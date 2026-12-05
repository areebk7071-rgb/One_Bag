import { AlertTriangle } from 'lucide-react';
import type { ReactNode } from 'react';

interface ErrorStateProps {
  title?: string;
  message: string;
  action?: ReactNode;
}

export function ErrorState({
  title = 'Unable to complete request',
  message,
  action,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
        <div className="space-y-1.5">
          <h3 className="font-bold text-red-950">{title}</h3>
          <p className="text-xs leading-relaxed text-red-800 sm:text-sm">{message}</p>
          {action && <div className="pt-1.5">{action}</div>}
        </div>
      </div>
    </div>
  );
}
