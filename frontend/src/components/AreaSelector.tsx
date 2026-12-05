import { MapPin } from 'lucide-react';
import { getKarachiAreas } from '../services';
import type { KarachiArea } from '../types';

interface AreaSelectorProps {
  id?: string;
  label?: string;
  value: KarachiArea | '';
  onChange: (area: KarachiArea | '') => void;
  allowAll?: boolean;
  required?: boolean;
  error?: string | null;
}

export function AreaSelector({
  id = 'karachi-area',
  label = 'Karachi Neighbourhood',
  value,
  onChange,
  allowAll = false,
  required = false,
  error = null,
}: AreaSelectorProps) {
  const areas = getKarachiAreas();

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold text-slate-800">
        {label}
        {required && (
          <span className="ml-1 text-red-700" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="relative">
        <MapPin
          className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <select
          id={id}
          value={value}
          required={required}
          aria-invalid={Boolean(error)}
          onChange={(e) => onChange(e.target.value as KarachiArea | '')}
          className={`min-h-[44px] w-full appearance-none rounded-xl border bg-white py-2.5 pr-9 pl-9 text-base font-medium text-slate-900 focus:ring-2 focus:outline-none sm:text-sm ${
            error
              ? 'border-red-400 focus:border-red-600 focus:ring-red-600/20'
              : 'border-slate-200 focus:border-red-700 focus:ring-red-700/20'
          }`}
        >
          {allowAll ? (
            <option value="">All Karachi Areas</option>
          ) : (
            <option value="" disabled>
              Select a Karachi neighbourhood
            </option>
          )}
          {areas.map((area) => (
            <option key={area.id} value={area.name}>
              {area.name} ({area.zone})
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
