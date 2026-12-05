import { useState } from 'react';
import { Check, Copy, Info, Phone, PhoneOff } from 'lucide-react';
import type { DonorPublicListing } from '../types';
import { validatePakistaniPhone } from '../utils/validation';
import { Button } from './Button';

interface ContactDonorProps {
  donor: DonorPublicListing;
}

export function ContactDonor({ donor }: ContactDonorProps) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!donor.availability) {
    return (
      <Button variant="outline" disabled fullWidth>
        Currently Unavailable
      </Button>
    );
  }

  if (!revealed) {
    return (
      <Button variant="primary" fullWidth onClick={() => setRevealed(true)}>
        <Phone className="h-4 w-4" aria-hidden="true" />
        Contact Donor
      </Button>
    );
  }

  const parsedPhone = validatePakistaniPhone(donor.phone);
  const telHref = parsedPhone.valid
    ? parsedPhone.telHref
    : `tel:${donor.phone.replace(/[^\d+]/g, '')}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(donor.phone);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
            Consented Contact Number
          </p>
          <p className="font-mono text-sm font-bold text-slate-900">{donor.phone}</p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-green-700" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>

      {donor.is_demo ? (
        <div className="space-y-2">
          <button
            type="button"
            disabled
            className="inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-200 px-3 py-2 text-xs font-semibold text-slate-600"
          >
            <PhoneOff className="h-4 w-4" aria-hidden="true" />
            Calling Disabled (Demo Profile)
          </button>
          <p className="flex items-start gap-1.5 text-[11px] leading-snug text-slate-600">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
            <span>
              This is a fictional demo profile for testing. Demo phone numbers cannot be dialed.
            </span>
          </p>
        </div>
      ) : (
        <a
          href={telHref}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-red-800"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call {donor.full_name}
        </a>
      )}
    </div>
  );
}
