import { CheckCircle2, PauseCircle } from 'lucide-react';

interface AvailabilityBadgeProps {
  available: boolean;
}

export function AvailabilityBadge({ available }: AvailabilityBadgeProps) {
  if (available) {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700 ring-1 ring-green-200">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        Available
      </span>
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
      <PauseCircle className="h-3.5 w-3.5" aria-hidden="true" />
      Unavailable
    </span>
  );
}
