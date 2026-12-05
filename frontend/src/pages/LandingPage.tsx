import { ArrowRight, Droplets, HeartHandshake, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BLOOD_GROUPS, KARACHI_NEIGHBOURHOODS } from '../types';

export function LandingPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-red-700 via-red-600 to-rose-600 p-6 text-white shadow-sm sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide uppercase">
          <Droplets className="h-3.5 w-3.5" />
          Vibe Forge 2026 • Track B
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
          OneBag — Blood Donor Discovery for Karachi
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-red-50">
          Connecting families in Karachi with willing, consenting blood donors in their own
          neighbourhood—built for fast mobile discovery and verified availability.
        </p>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <Link
            to="/donors"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-red-700 shadow-xs transition-colors hover:bg-red-50"
          >
            Find Donors
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/register"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
          >
            <HeartHandshake className="h-4 w-4" />
            Become a Donor
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <Droplets className="h-5 w-5 text-red-600" />
          <h2 className="mt-2.5 text-sm font-bold text-slate-900">
            {BLOOD_GROUPS.length} Blood Groups Typed
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Shared strict TypeScript definitions for all ABO/Rh groups ({BLOOD_GROUPS.join(', ')}).
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <MapPin className="h-5 w-5 text-red-600" />
          <h2 className="mt-2.5 text-sm font-bold text-slate-900">
            {KARACHI_NEIGHBOURHOODS.length} Karachi Neighbourhoods
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Curated town and neighbourhood dataset ready for backend filtering and donor onboarding.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <ShieldCheck className="h-5 w-5 text-emerald-600" />
          <h2 className="mt-2.5 text-sm font-bold text-slate-900">Foundation Stage Ready</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Routing, strict types, state wrappers, and safe Supabase initialization are verified.
          </p>
        </div>
      </section>
    </div>
  );
}
