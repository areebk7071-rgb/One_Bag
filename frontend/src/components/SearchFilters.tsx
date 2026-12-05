import type { FormEvent } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import type { BloodGroup, DonorSearchFilters, KarachiArea } from '../types';
import { AreaSelector } from './AreaSelector';
import { BloodGroupSelector } from './BloodGroupSelector';
import { Button } from './Button';

interface SearchFiltersProps {
  draftFilters: DonorSearchFilters;
  onDraftChange: (next: DonorSearchFilters) => void;
  onApply: () => void;
  onClear: () => void;
  loading?: boolean;
}

export function SearchFilters({
  draftFilters,
  onDraftChange,
  onApply,
  onClear,
  loading = false,
}: SearchFiltersProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onApply();
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Donor search filters"
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5"
    >
      <BloodGroupSelector
        id="search-blood-group"
        label="Blood Group"
        value={draftFilters.bloodGroup}
        onChange={(group: BloodGroup | null) =>
          onDraftChange({ ...draftFilters, bloodGroup: group })
        }
        allowAll
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-end">
        <AreaSelector
          id="search-karachi-area"
          label="Karachi Neighbourhood"
          value={draftFilters.area ?? ''}
          onChange={(area: KarachiArea | '') =>
            onDraftChange({ ...draftFilters, area: area || null })
          }
          allowAll
        />

        <label className="flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2">
          <span className="text-sm font-semibold text-slate-800">Available donors only</span>
          <input
            type="checkbox"
            checked={draftFilters.onlyAvailable}
            onChange={(e) =>
              onDraftChange({ ...draftFilters, onlyAvailable: e.target.checked })
            }
            className="h-5 w-5 rounded border-slate-300 text-red-700 focus:ring-red-700"
          />
        </label>
      </div>

      <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:items-center">
        <Button type="submit" variant="primary" loading={loading} className="sm:min-w-[140px]">
          <Search className="h-4 w-4" aria-hidden="true" />
          Search Donors
        </Button>
        <Button type="button" variant="outline" onClick={onClear} disabled={loading}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Clear Filters
        </Button>
      </div>
    </form>
  );
}
