import type { BloodGroup } from '../types';

interface BloodGroupBadgeProps {
  bloodGroup: BloodGroup;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: 'h-10 min-w-[40px] px-2 text-xs rounded-t-md rounded-b-xl',
  md: 'h-14 min-w-[52px] px-2.5 text-lg rounded-t-lg rounded-b-2xl',
  lg: 'h-16 min-w-[58px] px-3 text-xl rounded-t-lg rounded-b-[1.25rem]',
};

export function BloodGroupBadge({ bloodGroup, size = 'md' }: BloodGroupBadgeProps) {
  return (
    <span
      aria-label={`Blood group ${bloodGroup}`}
      className={`inline-flex shrink-0 items-center justify-center border-t-4 border-red-300 bg-red-700 font-display font-extrabold tracking-tight text-white ${SIZE_CLASSES[size]}`}
    >
      {bloodGroup}
    </span>
  );
}
