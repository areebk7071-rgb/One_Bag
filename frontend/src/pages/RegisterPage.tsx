import { HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../components/StateFeedback';

export function RegisterPage() {
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-2 text-red-600">
          <HeartHandshake className="h-5 w-5" />
          <h1 className="text-lg font-bold text-slate-900">Donor Registration</h1>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          Placeholder route for Supabase Auth sign-up and donor profile creation (blood group,
          Karachi neighbourhood, contact consent, and initial availability).
        </p>
      </section>

      <EmptyState
        title="Registration form queued for Feature Stage"
        description="Once Supabase Auth and the donors table are provisioned in Prompt 2, donor onboarding will connect here."
        action={
          <Link
            to="/login"
            className="inline-flex min-h-[40px] items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Already registered? Go to Login
          </Link>
        }
      />
    </div>
  );
}
