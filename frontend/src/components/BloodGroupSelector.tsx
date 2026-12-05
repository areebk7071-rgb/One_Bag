import { getAvailableBloodGroups } from '../services';
import type { BloodGroup } from '../types';

interface BloodGroupSelectorProps {
  id?: string;
  label?: string;
  value: BloodGroup | null;
  onChange: (group: BloodGroup | null) => void;
  allowAll?: boolean;
  required?: boolean;
  error?: string | null;
}

export function BloodGroupSelector({
  id = 'blood-group-selector',
  label = 'Blood Group',
  value,
  onChange,
  allowAll = false,
  required = false,
  error = null,
}: BloodGroupSelectorProps) {
  const bloodGroups = getAvailableBloodGroups();

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="block text-sm font-semibold text-slate-800">
          {label}
          {required && (
            <span className="ml-1 text-red-700" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {allowAll && value !== null && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="text-xs font-semibold text-red-700 hover:text-red-800"
          >
            Reset
          </button>
        )}
      </div>

      <div
        id={id}
        role="group"
        aria-label={label}
        className={`grid gap-2 ${allowAll ? 'grid-cols-3 sm:grid-cols-9' : 'grid-cols-4 sm:grid-cols-8'}`}
      >
        {allowAll && (
          <button
            type="button"
            aria-pressed={value === null}
            onClick={() => onChange(null)}
            className={`col-span-3 min-h-[44px] rounded-xl border px-3 text-xs font-semibold transition-colors sm:col-span-1 ${
              value === null
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            All
          </button>
        )}

        {bloodGroups.map((group) => {
          const selected = value === group;
          return (
            <button
              key={group}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(selected && allowAll ? null : group)}
              className={`min-h-[44px] rounded-xl border text-sm font-bold transition-colors ${
                selected
                  ? 'border-red-700 bg-red-700 text-white shadow-xs'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-red-300 hover:bg-red-50'
              }`}
            >
              {group}
            </button>
          );
        })}
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
