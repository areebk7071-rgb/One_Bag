import { ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

export const MEDICAL_DISCLAIMER_TEXT =
  'OneBag connects families with willing donors. Donor availability and blood compatibility must be confirmed directly with the donor and treating hospital. In an emergency, contact your hospital immediately.';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl space-y-4 px-4 py-6">
        <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <p>{MEDICAL_DISCLAIMER_TEXT}</p>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            <strong className="font-semibold text-slate-800">OneBag</strong> — The right donor.
            The right neighbourhood. Faster.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/donors" className="hover:text-slate-800">
              Find Donors
            </Link>
            <Link to="/register" className="hover:text-slate-800">
              Become a Donor
            </Link>
            <Link to="/login" className="hover:text-slate-800">
              Donor Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
