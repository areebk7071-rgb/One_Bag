import { useState } from 'react';
import { Check, Copy, Info, MessageCircle, Phone, PhoneOff } from 'lucide-react';
import type { BloodGroup, DonorPublicListing } from '../types';
import { validatePakistaniPhone } from '../utils/validation';
import { Button } from './Button';

interface ContactDonorProps {
  donor: DonorPublicListing;
  neededGroup?: BloodGroup | null;
}

export function ContactDonor({ donor, neededGroup = null }: ContactDonorProps) {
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

  const message = `Assalam o alaikum ${donor.full_name}, I found you on OneBag. We need ${
    neededGroup ? `blood for a ${neededGroup} patient` : 'a blood donation'
  }. Are you able to help?`;
  const whatsappHref = parsedPhone.valid
    ? `https://wa.me/${parsedPhone.telHref.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
    : null;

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
        <div className="flex flex-col gap-2 sm:flex-row">
          <a
            href={telHref}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call
          </a>
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-green-700 bg-white px-4 py-2.5 text-sm font-semibold text-green-800 hover:bg-green-50"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          )}
        </div>
      )}
    </div>
  );
}
