import type { BloodGroup } from '../types';

interface BloodGroupBadgeProps {
  bloodGroup: BloodGroup;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: 'h-9 min-w-[40px] px-2 text-xs rounded-lg',
  md: 'h-12 min-w-[52px] px-2.5 text-base rounded-xl',
  lg: 'h-14 min-w-[60px] px-3 text-lg rounded-xl',
};

export function BloodGroupBadge({ bloodGroup, size = 'md' }: BloodGroupBadgeProps) {
  return (
    <span
      aria-label={`Blood group ${bloodGroup}`}
      className={`inline-flex shrink-0 items-center justify-center bg-red-700 font-extrabold tracking-tight text-white shadow-xs ${SIZE_CLASSES[size]}`}
    >
      {bloodGroup}
    </span>
  );
}
