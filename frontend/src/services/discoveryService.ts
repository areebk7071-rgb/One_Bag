import {
  BLOOD_GROUPS,
  KARACHI_AREA_NAMES,
  KARACHI_NEIGHBOURHOODS,
  type ApiResponse,
  type BloodGroup,
  type DonorPublicListing,
  type DonorSearchFilters,
  type KarachiNeighbourhood,
} from '../types';
import { fail, normalizeSupabaseError, ok, validationError } from './errorNormalizer';
import { getSupabaseClient } from './supabase';

export async function searchDonors(
  filters: Partial<DonorSearchFilters> = {},
): Promise<ApiResponse<DonorPublicListing[]>> {
  const bloodGroup = filters.bloodGroup ?? null;
  const area = filters.area ?? null;
  const onlyAvailable = filters.onlyAvailable ?? true;

  if (bloodGroup !== null && !(BLOOD_GROUPS as readonly string[]).includes(bloodGroup)) {
    return fail(
      validationError(
        'Please select a valid blood group (A+, A-, B+, B-, AB+, AB-, O+, O-).',
        'INVALID_BLOOD_GROUP',
      ),
    );
  }

  if (area !== null && !(KARACHI_AREA_NAMES as readonly string[]).includes(area)) {
    return fail(
      validationError('Please select a valid Karachi neighbourhood.', 'INVALID_KARACHI_AREA'),
    );
  }

  const clientRes = getSupabaseClient();
  if (!clientRes.ok) return fail(clientRes.error);

  try {
    const { data, error } = await clientRes.data.rpc('search_public_donors', {
      p_blood_group: bloodGroup,
      p_area: area,
      p_only_available: onlyAvailable,
    });

    if (error) {
      return fail(normalizeSupabaseError(error, 'Unable to search blood donors.'));
    }

    return ok((data ?? []) as DonorPublicListing[]);
  } catch (err) {
    return fail(normalizeSupabaseError(err, 'Unable to search blood donors.'));
  }
}

export function getAvailableBloodGroups(): readonly BloodGroup[] {
  return BLOOD_GROUPS;
}

export function getKarachiAreas(): readonly KarachiNeighbourhood[] {
  return KARACHI_NEIGHBOURHOODS;
}
