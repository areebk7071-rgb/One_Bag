import { HeartHandshake, MapPin, PhoneCall, Search, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BagFinder } from '../components/BagFinder';

const HOW_IT_WORKS_STEPS = [
  {
    title: 'Choose the blood group',
    description: 'Select the required ABO/Rh blood group and filter by Karachi neighbourhood.',
    icon: Search,
  },
  {
    title: 'Find available nearby donors',
    description: 'See consenting donors marked available along with when they last confirmed.',
    icon: MapPin,
  },
  {
    title: 'Contact a willing donor',
    description: 'Reveal the donor’s consented phone number and coordinate directly.',
    icon: PhoneCall,
  },
];

export function LandingPage() {
  return (
    <div className="space-y-12">
      <section className="grid grid-cols-1 items-center gap-8 rounded-[2rem] bg-red-900 p-5 text-white sm:p-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h1 className="text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl">
            Someone nearby could save a life.
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-red-100">
            Find willing blood donors in your Karachi neighbourhood and call them directly. No
            account needed to search.
          </p>
          <div className="hidden gap-3 sm:flex">
            <Link
              to="/donors"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-red-900 hover:bg-red-50"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              Browse all donors
            </Link>
            <Link
              to="/register"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-red-300/50 px-5 text-sm font-bold hover:bg-red-800"
            >
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              Become a donor
            </Link>
          </div>
        </div>
        <BagFinder />
      </section>

      <section aria-labelledby="how-it-works-heading" className="space-y-6">
        <h2 id="how-it-works-heading" className="text-2xl font-bold">
          How OneBag works
        </h2>
        <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item, index) => {
            const Icon = item.icon;
            return (
              <li key={item.title} className="relative flex gap-4 md:block">
                {index < HOW_IT_WORKS_STEPS.length - 1 && (
                  <span aria-hidden="true" className="absolute top-12 -bottom-6 left-[23px] w-0.5 bg-red-200 md:top-[23px] md:-right-6 md:bottom-auto md:left-12 md:h-0.5 md:w-auto" />
                )}
                <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-700 text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="md:mt-4">
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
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
