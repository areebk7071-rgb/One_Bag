import { ArrowRight, HeartHandshake, MapPin, PhoneCall, Search, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getAvailableBloodGroups } from '../services';

const HOW_IT_WORKS_STEPS = [
  {
    step: '1',
    title: 'Choose the blood group',
    description: 'Select the required ABO/Rh blood group and filter by Karachi neighbourhood.',
    icon: Search,
  },
  {
    step: '2',
    title: 'Find available nearby donors',
    description: 'See consenting donors marked available along with when they last confirmed.',
    icon: MapPin,
  },
  {
    step: '3',
    title: 'Contact a willing donor',
    description: 'Reveal the donor’s consented phone number and coordinate directly.',
    icon: PhoneCall,
  },
];

export function LandingPage() {
  const bloodGroups = getAvailableBloodGroups();

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="space-y-4 md:col-span-7">
            <p className="inline-flex items-center rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 ring-1 ring-red-200">
              Karachi Community Blood Donor Network
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Someone nearby could save a life.
            </h1>
            <p className="text-base leading-relaxed text-slate-600">
              Find willing blood donors across Karachi. Search by blood group and neighbourhood, and
              connect directly.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Link
                to="/donors"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-red-700 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-red-800"
              >
                Find a Donor
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/register"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
              >
                <HeartHandshake className="h-4 w-4 text-red-700" aria-hidden="true" />
                Become a Donor
              </Link>
            </div>
          </div>

          {/* Tasteful Healthcare SVG Illustration */}
          <div className="flex justify-center md:col-span-5">
            <div className="w-full max-w-[280px] rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <svg
                viewBox="0 0 240 190"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Karachi blood donor connection illustration"
                className="h-auto w-full"
              >
                <rect x="12" y="16" width="216" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
                <path
                  d="M40 120C72 95 102 105 130 82C155 61 178 68 202 52"
                  stroke="#CBD5E1"
                  strokeWidth="2.5"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                />
                {/* Blood drop center mark */}
                <path
                  d="M120 42C120 42 94 73 94 92C94 106.36 105.64 118 120 118C134.36 118 146 106.36 146 92C146 73 120 42 120 42Z"
                  fill="#B91C1C"
                />
                <path
                  d="M120 79V99M110 89H130"
                  stroke="#FFFFFF"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                {/* Neighbourhood nodes */}
                <circle cx="48" cy="116" r="8" fill="#15803D" />
                <circle cx="48" cy="116" r="14" stroke="#15803D" strokeOpacity="0.25" strokeWidth="2" />
                <circle cx="192" cy="56" r="8" fill="#B91C1C" />
                <circle cx="192" cy="56" r="14" stroke="#B91C1C" strokeOpacity="0.2" strokeWidth="2" />
                {/* Bottom status bar */}
                <rect x="34" y="136" width="172" height="22" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
                <circle cx="48" cy="147" r="4" fill="#15803D" />
                <rect x="60" y="143" width="84" height="8" rx="4" fill="#CBD5E1" />
                <rect x="156" y="141" width="40" height="12" rx="6" fill="#FEE2E2" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Blood Group Shortcuts */}
      <section aria-labelledby="blood-shortcuts-heading" className="space-y-4">
        <div>
          <h2 id="blood-shortcuts-heading" className="text-lg font-bold text-slate-900">
            Search by Blood Group
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Select a blood group to view available consenting donors in Karachi.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {bloodGroups.map((group) => (
            <Link
              key={group}
              to={`/donors?blood_group=${encodeURIComponent(group)}`}
              className="group flex min-h-[72px] items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs transition-colors hover:border-red-300 hover:bg-red-50/40"
            >
              <div>
                <span className="block text-xl font-extrabold text-red-700">{group}</span>
                <span className="block text-xs font-medium text-slate-500">Find donors</span>
              </div>
              <ArrowRight
                className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-red-700"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section aria-labelledby="how-it-works-heading" className="space-y-4">
        <h2 id="how-it-works-heading" className="text-lg font-bold text-slate-900">
          How OneBag Works
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-sm font-bold text-red-700">
                    {item.step}
                  </span>
                  <Icon className="h-5 w-5 text-slate-400" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Trust & Verification Note */}
      <section
        aria-labelledby="trust-heading"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
      >
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-green-700" aria-hidden="true" />
          <div className="space-y-1.5">
            <h2 id="trust-heading" className="text-base font-bold text-slate-900">
              Self-Reported Availability &amp; Hospital Verification
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Donor availability and neighbourhoods on OneBag are self-reported by volunteers and
              show when they were last confirmed. Always reconfirm readiness directly with the
              donor and complete blood typing, screening, and cross-matching with your treating
              hospital before relying on a match.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
