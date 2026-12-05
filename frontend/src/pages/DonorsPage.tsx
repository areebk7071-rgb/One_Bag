import { useEffect, useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { DonorCard } from '../components/DonorCard';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { MEDICAL_DISCLAIMER_TEXT } from '../components/Footer';
import { LoadingState } from '../components/LoadingState';
import { SearchFilters } from '../components/SearchFilters';
import { useDonorSearch } from '../hooks/useDonorSearch';
import {
  BLOOD_GROUPS,
  KARACHI_AREA_NAMES,
  type BloodGroup,
  type DonorSearchFilters,
  type KarachiArea,
} from '../types';

function parseFiltersFromSearchParams(params: URLSearchParams): DonorSearchFilters {
  const rawGroup = params.get('blood_group');
  const rawArea = params.get('area');
  const rawAvailable = params.get('available');

  const bloodGroup =
    rawGroup && (BLOOD_GROUPS as readonly string[]).includes(rawGroup)
      ? (rawGroup as BloodGroup)
      : null;

  const area =
    rawArea && (KARACHI_AREA_NAMES as readonly string[]).includes(rawArea)
      ? (rawArea as KarachiArea)
      : null;

  const onlyAvailable = rawAvailable === 'false' ? false : true;

  return { bloodGroup, area, onlyAvailable };
}

export function DonorsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const appliedFilters = parseFiltersFromSearchParams(searchParams);

  const [draftFilters, setDraftFilters] = useState<DonorSearchFilters>(appliedFilters);

  useEffect(() => {
    setDraftFilters(parseFiltersFromSearchParams(searchParams));
  }, [searchParams]);

  const { donors, loading, error, hasSearched, refresh } = useDonorSearch(appliedFilters);

  const commitFilters = (next: DonorSearchFilters) => {
    const params = new URLSearchParams();
    if (next.bloodGroup) params.set('blood_group', next.bloodGroup);
    if (next.area) params.set('area', next.area);
    if (!next.onlyAvailable) params.set('available', 'false');
    setSearchParams(params, { replace: false });
  };

  const handleFilterChange = (next: DonorSearchFilters) => {
    setDraftFilters(next);
    commitFilters(next);
  };

  const handleApply = () => {
    commitFilters(draftFilters);
    void refresh();
  };

  const handleClear = () => {
    const cleared: DonorSearchFilters = {
      bloodGroup: null,
      area: null,
      onlyAvailable: true,
    };
    setDraftFilters(cleared);
    setSearchParams(new URLSearchParams(), { replace: false });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Find Blood Donors in Karachi
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Filter consenting donors by blood group and neighbourhood. Most recently confirmed
            donors appear first.
          </p>
        </div>

        <Link
          to="/register"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
        >
          Register as a Donor
        </Link>
      </div>

      <SearchFilters
        draftFilters={draftFilters}
        onDraftChange={handleFilterChange}
        onApply={handleApply}
        onClear={handleClear}
        loading={loading}
      />

      {/* Results Summary Bar */}
      <div className="flex items-center justify-between text-sm">
        <p className="font-semibold text-slate-700">
          {loading
            ? 'Searching Karachi donors...'
            : `${donors.length} ${donors.length === 1 ? 'donor' : 'donors'} found`}
        </p>
        {!loading && (appliedFilters.bloodGroup || appliedFilters.area) && (
          <button
            type="button"
            onClick={handleClear}
            className="text-xs font-semibold text-red-700 hover:text-red-800"
          >
            Reset search
          </button>
        )}
      </div>

      {/* States */}
      {loading && <LoadingState message="Fetching available donors from Supabase..." />}

      {!loading && error && (
        <ErrorState
          title="Could not load donor directory"
          message={error.message}
          action={
            <Button variant="outline" onClick={() => void refresh()}>
              Try Again
            </Button>
          }
        />
      )}

      {!loading && !error && hasSearched && donors.length === 0 && (
        <EmptyState
          title="No matching donors found"
          description="Try broadening your search to another nearby Karachi neighbourhood, checking all blood groups, or searching compatible donor types with your hospital blood bank."
          action={
            <>
              {appliedFilters.area && (
                <Button
                  variant="primary"
                  onClick={() => commitFilters({ ...appliedFilters, area: null })}
                >
                  Search All Karachi Areas
                </Button>
              )}
              <Button variant="outline" onClick={handleClear}>
                Clear All Filters
              </Button>
            </>
          }
        />
      )}

      {!loading && !error && donors.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {donors.map((donor) => (
            <DonorCard key={donor.id} donor={donor} />
          ))}
        </div>
      )}

      {/* Medical & Emergency Disclaimer */}
      <aside className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-600">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
        <p>{MEDICAL_DISCLAIMER_TEXT}</p>
      </aside>
    </div>
  );
}
