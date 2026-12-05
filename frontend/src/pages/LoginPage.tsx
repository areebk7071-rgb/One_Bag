import { LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../components/StateFeedback';

export function LoginPage() {
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-2 text-red-600">
          <LogIn className="h-5 w-5" />
          <h1 className="text-lg font-bold text-slate-900">Donor Login</h1>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          Placeholder route for returning Karachi donors to sign in via Supabase Authentication and
          manage their availability status.
        </p>
      </section>

      <EmptyState
        title="Donor login queued for Feature Stage"
        description="Authentication methods will live inside frontend/src/services/ once Supabase Auth is configured."
        action={
          <Link
            to="/dashboard"
            className="inline-flex min-h-[40px] items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Preview Dashboard Route
          </Link>
        }
      />
    </div>
  );
}
