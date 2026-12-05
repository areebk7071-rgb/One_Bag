import {
  BLOOD_GROUPS,
  KARACHI_AREA_NAMES,
  type ApiResponse,
  type BloodGroup,
  type Donor,
  type DonorProfileUpdatePayload,
  type DonorRegistrationPayload,
  type KarachiArea,
} from '../types';
import { fail, normalizeSupabaseError, ok, validationError } from './errorNormalizer';
import { getSupabaseClient } from './supabase';

function isValidBloodGroup(value: string): value is BloodGroup {
  return (BLOOD_GROUPS as readonly string[]).includes(value);
}

function isValidKarachiArea(value: string): value is KarachiArea {
  return (KARACHI_AREA_NAMES as readonly string[]).includes(value);
}

async function requireAuthenticatedUserId(): Promise<ApiResponse<string>> {
  const clientRes = getSupabaseClient();
  if (!clientRes.ok) return fail(clientRes.error);

  const { data, error } = await clientRes.data.auth.getUser();
  if (error || !data.user) {
    return fail({
      code: 'UNAUTHORIZED_OPERATION',
      message: 'Please log in to manage your donor profile.',
    });
  }

  return ok(data.user.id);
}

export async function createDonorProfile(
  payload: DonorRegistrationPayload,
): Promise<ApiResponse<Donor>> {
  const fullName = payload.full_name.trim();
  const phone = payload.phone.trim();

  if (fullName.length < 2) {
    return fail(
      validationError('Full name must be at least 2 characters.', 'MISSING_REQUIRED_FIELD'),
    );
  }
  if (phone.length < 7) {
    return fail(
      validationError('Please provide a valid contact phone number.', 'MISSING_REQUIRED_FIELD'),
    );
  }
  if (!isValidBloodGroup(payload.blood_group)) {
    return fail(
      validationError(
        'Please select a valid blood group (A+, A-, B+, B-, AB+, AB-, O+, O-).',
        'INVALID_BLOOD_GROUP',
      ),
    );
  }
  if (!isValidKarachiArea(payload.area)) {
    return fail(
      validationError('Please select a valid Karachi neighbourhood.', 'INVALID_KARACHI_AREA'),
    );
  }

  const clientRes = getSupabaseClient();
  if (!clientRes.ok) return fail(clientRes.error);

  const userRes = await requireAuthenticatedUserId();
  if (!userRes.ok) return fail(userRes.error);

  try {
    const { data, error } = await clientRes.data
      .from('donors')
      .insert({
        user_id: userRes.data,
        full_name: fullName,
        blood_group: payload.blood_group,
        phone,
        area: payload.area,
        availability: payload.availability ?? true,
        contact_consent: payload.contact_consent,
        is_demo: false,
      })
      .select('*')
      .single();

    if (error) {
      return fail(normalizeSupabaseError(error, 'Failed to create donor profile.'));
    }

    return ok(data as Donor);
  } catch (err) {
    return fail(normalizeSupabaseError(err, 'Failed to create donor profile.'));
  }
}

export async function getDonorProfile(): Promise<ApiResponse<Donor | null>> {
  const clientRes = getSupabaseClient();
  if (!clientRes.ok) return fail(clientRes.error);

  const userRes = await requireAuthenticatedUserId();
  if (!userRes.ok) return fail(userRes.error);

  try {
    const { data, error } = await clientRes.data
      .from('donors')
      .select('*')
      .eq('user_id', userRes.data)
      .maybeSingle();

    if (error) {
      return fail(normalizeSupabaseError(error, 'Failed to fetch donor profile.'));
    }

    return ok((data as Donor | null) ?? null);
  } catch (err) {
    return fail(normalizeSupabaseError(err, 'Failed to fetch donor profile.'));
  }
}

export async function updateDonorProfile(
  updates: DonorProfileUpdatePayload,
): Promise<ApiResponse<Donor>> {
  const cleanUpdates: DonorProfileUpdatePayload = {};

  if (updates.full_name !== undefined) {
    const trimmed = updates.full_name.trim();
    if (trimmed.length < 2) {
      return fail(
        validationError('Full name must be at least 2 characters.', 'MISSING_REQUIRED_FIELD'),
      );
    }
    cleanUpdates.full_name = trimmed;
  }

  if (updates.phone !== undefined) {
    const trimmed = updates.phone.trim();
    if (trimmed.length < 7) {
      return fail(
        validationError('Please provide a valid contact phone number.', 'MISSING_REQUIRED_FIELD'),
      );
    }
    cleanUpdates.phone = trimmed;
  }

  if (updates.blood_group !== undefined) {
    if (!isValidBloodGroup(updates.blood_group)) {
      return fail(
        validationError(
          'Please select a valid blood group (A+, A-, B+, B-, AB+, AB-, O+, O-).',
          'INVALID_BLOOD_GROUP',
        ),
      );
    }
    cleanUpdates.blood_group = updates.blood_group;
  }

  if (updates.area !== undefined) {
    if (!isValidKarachiArea(updates.area)) {
      return fail(
        validationError('Please select a valid Karachi neighbourhood.', 'INVALID_KARACHI_AREA'),
      );
    }
    cleanUpdates.area = updates.area;
  }

  if (updates.availability !== undefined) {
    cleanUpdates.availability = updates.availability;
  }

  if (updates.contact_consent !== undefined) {
    cleanUpdates.contact_consent = updates.contact_consent;
  }

  if (Object.keys(cleanUpdates).length === 0) {
    return fail(validationError('No profile changes were provided.', 'MISSING_REQUIRED_FIELD'));
  }

  const clientRes = getSupabaseClient();
  if (!clientRes.ok) return fail(clientRes.error);

  const userRes = await requireAuthenticatedUserId();
  if (!userRes.ok) return fail(userRes.error);

  try {
    const { data, error } = await clientRes.data
      .from('donors')
      .update(cleanUpdates)
      .eq('user_id', userRes.data)
      .select('*')
      .single();

    if (error) {
      return fail(normalizeSupabaseError(error, 'Failed to update donor profile.'));
    }

    return ok(data as Donor);
  } catch (err) {
    return fail(normalizeSupabaseError(err, 'Failed to update donor profile.'));
  }
}

export async function updateAvailability(availability: boolean): Promise<ApiResponse<Donor>> {
  const clientRes = getSupabaseClient();
  if (!clientRes.ok) return fail(clientRes.error);

  const userRes = await requireAuthenticatedUserId();
  if (!userRes.ok) return fail(userRes.error);

  try {
    const { data, error } = await clientRes.data.rpc('update_my_availability', {
      p_availability: availability,
    });

    if (error) {
      return fail(normalizeSupabaseError(error, 'Failed to update availability status.'));
    }

    return ok(data as Donor);
  } catch (err) {
    return fail(normalizeSupabaseError(err, 'Failed to update availability status.'));
  }
}

export async function confirmAvailability(): Promise<ApiResponse<Donor>> {
  const clientRes = getSupabaseClient();
  if (!clientRes.ok) return fail(clientRes.error);

  const userRes = await requireAuthenticatedUserId();
  if (!userRes.ok) return fail(userRes.error);

  try {
    const { data, error } = await clientRes.data.rpc('confirm_my_availability');

    if (error) {
      return fail(normalizeSupabaseError(error, 'Failed to confirm donor availability.'));
    }

    return ok(data as Donor);
  } catch (err) {
    return fail(normalizeSupabaseError(err, 'Failed to confirm donor availability.'));
  }
}
