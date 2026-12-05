import { LayoutDashboard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../components/StateFeedback';

export function DashboardPage() {
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-2 text-red-600">
          <LayoutDashboard className="h-5 w-5" />
          <h1 className="text-lg font-bold text-slate-900">Donor Dashboard</h1>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          Placeholder route for authenticated donors to confirm availability, update their
          last-confirmed timestamp, and manage contact consent.
        </p>
      </section>

      <EmptyState
        title="Donor dashboard queued for Feature Stage"
        description="Availability toggles and profile updates will connect to Supabase RLS and RPC functions in upcoming prompts."
        action={
          <Link
            to="/donors"
            className="inline-flex min-h-[40px] items-center rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
          >
            Back to Donor Discovery
          </Link>
        }
      />
    </div>
  );
}

