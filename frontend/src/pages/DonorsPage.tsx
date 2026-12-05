import { Share2 } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { DonorCard } from '../components/DonorCard';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { DonorListSkeleton } from '../components/DonorListSkeleton';
import { SearchFilters } from '../components/SearchFilters';
import { useDonorSearch } from '../hooks/useDonorSearch';
import { useToast } from '../hooks/useToast';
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

  return {
    bloodGroup,
    area,
    onlyAvailable,
    includeCompatible: params.get('compatible') === 'true',
    includeNearby: params.get('nearby') === 'true',
  };
}

export function DonorsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = parseFiltersFromSearchParams(searchParams);
  const { donors, loading, error, refresh } = useDonorSearch(filters);
  const { showToast } = useToast();

  const commitFilters = (next: DonorSearchFilters) => {
    const params = new URLSearchParams();
    if (next.bloodGroup) params.set('blood_group', next.bloodGroup);
    if (next.area) params.set('area', next.area);
    if (!next.onlyAvailable) params.set('available', 'false');
    if (next.includeCompatible && next.bloodGroup) params.set('compatible', 'true');
    if (next.includeNearby && next.area) params.set('nearby', 'true');
    setSearchParams(params);
  };

  const handleClear = () => setSearchParams(new URLSearchParams());

  const handleShare = async () => {
    const url = window.location.href;
    const title = filters.bloodGroup
      ? `${filters.bloodGroup} blood needed in ${filters.area ?? 'Karachi'}`
      : 'Blood donors in Karachi';
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
      } else {
        await navigator.clipboard.writeText(url);
        showToast('Search link copied.', 'success');
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      showToast('Could not share. Copy the address from your browser instead.', 'error');
    }
  };

  const canWiden =
    (filters.bloodGroup && !filters.includeCompatible) || (filters.area && !filters.includeNearby);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Find blood donors in Karachi</h1>
        <p className="mt-1 text-sm text-slate-600">
          Closest matches appear first, then the most recently confirmed.
        </p>
      </div>

      <SearchFilters filters={filters} onChange={commitFilters} onClear={handleClear} />

      <div className="flex min-h-[44px] items-center justify-between gap-3">
        <p aria-live="polite" className="font-display text-lg font-bold">
          {loading
            ? 'Searching donors…'
            : error
              ? ''
              : `${donors.length} ${donors.length === 1 ? 'donor' : 'donors'} found`}
        </p>
        <Button variant="outline" onClick={() => void handleShare()}>
          <Share2 className="h-4 w-4" aria-hidden="true" />
          Share search
        </Button>
      </div>

      {loading && <DonorListSkeleton />}

      {!loading && error && (
        <ErrorState
          title="Could not load donors"
          message={error.message}
          action={
            <Button variant="outline" onClick={() => void refresh()}>
              Try again
            </Button>
          }
        />
      )}

      {!loading && !error && donors.length === 0 && (
        <EmptyState
          title="No matching donors yet"
          description="Widen the search to compatible groups and nearby areas, or contact your hospital blood bank."
          action={
            <>
              {canWiden && (
                <Button
                  onClick={() =>
                    commitFilters({ ...filters, includeCompatible: true, includeNearby: true })
                  }
                >
                  Widen search
                </Button>
              )}
              <Button variant="outline" onClick={handleClear}>
                Clear filters
              </Button>
            </>
          }
        />
      )}

      {!loading && !error && donors.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {donors.map((donor) => (
            <DonorCard key={donor.id} donor={donor} neededGroup={filters.bloodGroup} />
          ))}
        </div>
      )}
    </div>
  );
}
