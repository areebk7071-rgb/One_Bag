import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmptyState, ErrorState, LoadingState } from '../components/StateFeedback';
import { getSupabaseClient } from '../services/supabase';
import { BLOOD_GROUPS, KARACHI_NEIGHBOURHOODS } from '../types';

export function DonorsPage() {
  const clientResult = getSupabaseClient();

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-2 text-red-600">
          <Search className="h-5 w-5" />
          <h1 className="text-lg font-bold text-slate-900">Donor Discovery</h1>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          Placeholder route for searching Karachi donors by blood group ({BLOOD_GROUPS.join(', ')})
          across {KARACHI_NEIGHBOURHOODS.length} neighbourhoods. Backend RPC integration will be
          wired in the next stage.
        </p>
      </section>

      {!clientResult.ok ? (
        <ErrorState
          title="Supabase client awaiting configuration"
          message={clientResult.error.message}
        />
      ) : (
        <EmptyState
          title="Donor discovery directory ready for backend wiring"
          description="Connect the PostgreSQL search RPC in Prompt 2/3 to list consenting, available Karachi donors here."
          action={
            <Link
              to="/register"
              className="inline-flex min-h-[40px] items-center rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
            >
              Go to Registration
            </Link>
          }
        />
      )}

      {/* Foundation state pattern preview (toggleable in upcoming stages) */}
      <details className="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600">
        <summary className="cursor-pointer font-semibold text-slate-800">
          Foundation UI State Patterns Ready
        </summary>
        <div className="mt-3">
          <LoadingState message="Example loading state component ready for async RPC calls" />
        </div>
      </details>
    </div>
  );
}
