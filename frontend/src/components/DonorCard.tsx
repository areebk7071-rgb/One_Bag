import { Clock, MapPin } from 'lucide-react';
import type { BloodGroup, DonorPublicListing } from '../types';
import { formatRelativeConfirmation } from '../utils/time';
import { AvailabilityBadge } from './AvailabilityBadge';
import { BloodGroupBadge } from './BloodGroupBadge';
import { ContactDonor } from './ContactDonor';

interface DonorCardProps {
  donor: DonorPublicListing;
  neededGroup?: BloodGroup | null;
}

export function DonorCard({ donor, neededGroup = null }: DonorCardProps) {
  const confirmation = formatRelativeConfirmation(donor.last_confirmed_at);

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-shadow hover:shadow-sm">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <BloodGroupBadge bloodGroup={donor.blood_group} size="lg" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="truncate text-base font-bold text-slate-900">{donor.full_name}</h3>
                {donor.is_demo && (
                  <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
                    Demo Profile
                  </span>
                )}
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                <span className="truncate font-medium">{donor.area}, Karachi</span>
              </p>
              {neededGroup && donor.blood_group !== neededGroup && (
                <p className="mt-1 text-xs font-semibold text-red-700">
                  Compatible with {neededGroup} (red cells)
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs">
          <div className="flex items-center gap-1.5">
          <Clock
            className={`h-3.5 w-3.5 shrink-0 ${confirmation.isStale ? 'text-amber-700' : 'text-green-700'}`}
            aria-hidden="true"
          />
          <span
            title={confirmation.exactDate}
            className={`font-semibold ${confirmation.isStale ? 'text-amber-800' : 'text-green-800'}`}
          >
            {confirmation.label}
            {confirmation.isStale && '. Check they are still available.'}
          </span>
          </div>
          <AvailabilityBadge available={donor.availability} />
        </div>
      </div>

      <div className="mt-3">
        <ContactDonor donor={donor} neededGroup={neededGroup} />
      </div>
    </article>
  );
}
