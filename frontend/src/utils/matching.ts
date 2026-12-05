import {
  KARACHI_NEIGHBOURHOODS,
  type DonorPublicListing,
  type DonorSearchFilters,
  type KarachiArea,
} from '../types';
import { RED_CELL_DONORS } from './compatibility';

export function zoneOf(area: KarachiArea) {
  return KARACHI_NEIGHBOURHOODS.find((n) => n.name === area)?.zone;
}

/**
 * Narrows and ranks donors: exact blood group first, then exact area,
 * then the most recently confirmed.
 */
export function matchDonors(
  donors: DonorPublicListing[],
  { bloodGroup, area, includeCompatible, includeNearby }: DonorSearchFilters,
): DonorPublicListing[] {
  const groups = bloodGroup
    ? includeCompatible
      ? RED_CELL_DONORS[bloodGroup]
      : [bloodGroup]
    : null;
  const zone = area ? zoneOf(area) : undefined;
  const rank = (d: DonorPublicListing) =>
    (bloodGroup && d.blood_group !== bloodGroup ? 2 : 0) + (area && d.area !== area ? 1 : 0);

  return donors
    .filter((d) => !groups || groups.includes(d.blood_group))
    .filter((d) => !area || d.area === area || (includeNearby && zoneOf(d.area) === zone))
    .sort(
      (a, b) =>
        rank(a) - rank(b) ||
        new Date(b.last_confirmed_at).getTime() - new Date(a.last_confirmed_at).getTime(),
    );
}
