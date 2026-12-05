import { RotateCcw } from 'lucide-react';
import type { BloodGroup, DonorSearchFilters, KarachiArea } from '../types';
import { RED_CELL_DONORS } from '../utils/compatibility';
import { zoneOf } from '../utils/matching';
import { AreaSelector } from './AreaSelector';
import { BloodGroupSelector } from './BloodGroupSelector';
import { Button } from './Button';
import { ToggleRow } from './ToggleRow';

interface SearchFiltersProps {
  filters: DonorSearchFilters;
  onChange: (next: DonorSearchFilters) => void;
  onClear: () => void;
}

export function SearchFilters({ filters, onChange, onClear }: SearchFiltersProps) {
  const { bloodGroup, area } = filters;

  return (
    <section
      aria-label="Donor search filters"
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
    >
      <BloodGroupSelector
        id="search-blood-group"
        label="Patient’s blood group"
        value={bloodGroup}
        onChange={(group: BloodGroup | null) => onChange({ ...filters, bloodGroup: group })}
        allowAll
      />

      <AreaSelector
        id="search-karachi-area"
        label="Karachi neighbourhood"
        value={area ?? ''}
        onChange={(next: KarachiArea | '') => onChange({ ...filters, area: next || null })}
        allowAll
      />

      <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
        <ToggleRow
          label="Compatible groups"
          hint={
            bloodGroup
              ? `Red cells: ${RED_CELL_DONORS[bloodGroup].join(', ')}`
              : 'Choose a blood group first'
          }
          disabled={!bloodGroup}
          checked={Boolean(filters.includeCompatible && bloodGroup)}
          onChange={(v) => onChange({ ...filters, includeCompatible: v })}
        />
        <ToggleRow
          label="Nearby areas"
          hint={area ? `All of ${zoneOf(area)} zone` : 'Choose a neighbourhood first'}
          disabled={!area}
          checked={Boolean(filters.includeNearby && area)}
          onChange={(v) => onChange({ ...filters, includeNearby: v })}
        />
        <ToggleRow
          label="Available now"
          hint="Hide paused donors"
          checked={filters.onlyAvailable}
          onChange={(v) => onChange({ ...filters, onlyAvailable: v })}
        />
      </div>

      <Button variant="ghost" onClick={onClear}>
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        Clear filters
      </Button>
    </section>
  );
}
