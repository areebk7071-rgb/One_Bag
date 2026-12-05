import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BLOOD_GROUPS, type BloodGroup } from '../types';
import { RED_CELL_DONORS } from '../utils/compatibility';

const BAG_PATH =
  'M52 26h96c18 0 28 12 28 30v138c0 24-16 40-40 40H64c-24 0-40-16-40-40V56c0-18 10-30 28-30Z';
const FILL_TOP = 46;
const FILL_BOTTOM = 234;

/** Pick the patient's group; the bag fills to show how many of the 8 groups can give. */
export function BagFinder() {
  const [group, setGroup] = useState<BloodGroup>('B+');
  const donors = RED_CELL_DONORS[group];
  const level = (donors.length / BLOOD_GROUPS.length) * (FILL_BOTTOM - FILL_TOP);

  return (
    <section
      aria-labelledby="bag-finder-heading"
      className="rounded-3xl bg-white p-5 text-slate-900 sm:p-6"
    >
      <h2 id="bag-finder-heading" className="text-lg font-bold">
        What is the patient’s blood group?
      </h2>

      <div role="group" aria-labelledby="bag-finder-heading" className="mt-3 grid grid-cols-4 gap-2">
        {BLOOD_GROUPS.map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={g === group}
            onClick={() => setGroup(g)}
            className={`min-h-[44px] rounded-xl border font-display text-base font-bold transition-colors ${
              g === group
                ? 'border-red-700 bg-red-700 text-white'
                : 'border-slate-200 hover:border-red-300 hover:bg-red-50'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-4">
        <svg viewBox="0 0 200 268" className="w-28 shrink-0 sm:w-36" aria-hidden="true">
          <defs>
            <clipPath id="bag-clip">
              <path d={BAG_PATH} />
            </clipPath>
          </defs>
          <path d="M66 234v28M100 234v28M134 234v28" className="stroke-slate-300" strokeWidth="10" strokeLinecap="round" />
          <path d={BAG_PATH} className="fill-slate-100" />
          <g clipPath="url(#bag-clip)">
            <rect
              x="0"
              width="200"
              height="240"
              className="fill-red-700 transition-transform duration-700 ease-out"
              style={{ transform: `translateY(${FILL_BOTTOM - level}px)` }}
            />
          </g>
          <path d={BAG_PATH} fill="none" className="stroke-slate-300" strokeWidth="4" />
          <rect x="82" y="8" width="36" height="20" rx="8" fill="none" className="stroke-slate-300" strokeWidth="4" />
          <rect x="46" y="84" width="108" height="92" rx="10" fill="#fff" className="stroke-slate-300" strokeWidth="2" />
          <text x="100" y="146" textAnchor="middle" className="fill-slate-900 font-display font-extrabold" fontSize="46">
            {group}
          </text>
        </svg>

        <div aria-live="polite" className="min-w-0">
          <p className="text-sm font-semibold">
            {donors.length === 1
              ? `Only ${group} donors can give red cells to this patient.`
              : `${donors.length} of 8 groups can give red cells to this patient.`}
          </p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {donors.map((d) => (
              <li key={d} className="rounded-lg bg-red-50 px-2 py-1 text-xs font-bold text-red-800">
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Link
        to={`/donors?blood_group=${encodeURIComponent(group)}&compatible=true`}
        className="mt-4 flex min-h-[48px] items-center justify-center rounded-xl bg-red-700 px-4 text-sm font-bold text-white hover:bg-red-800"
      >
        Find donors for {group}
      </Link>
      <p className="mt-2 text-xs text-slate-500">
        Red cells only. The treating hospital must cross-match every donation.
      </p>
    </section>
  );
}
