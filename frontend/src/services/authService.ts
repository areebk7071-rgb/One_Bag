import type { Session, User } from '@supabase/supabase-js';
import type { ApiResponse, Donor, DonorRegistrationPayload } from '../types';
import { createDonorProfile } from './donorService';
import { fail, normalizeSupabaseError, ok, validationError } from './errorNormalizer';
import { getSupabaseClient } from './supabase';

export interface RegisterDonorInput {
  email: string;
  password: string;
  profile?: DonorRegistrationPayload;
}

export interface RegisterDonorResult {
  user: User | null;
  session: Session | null;
  donorProfile: Donor | null;
  needsEmailConfirmation: boolean;
}

export interface AuthSessionResult {
  user: User;
  session: Session;
}

export async function registerDonor(
  input: RegisterDonorInput,
): Promise<ApiResponse<RegisterDonorResult>> {
  const email = input.email.trim();
  const password = input.password;

  if (!email) {
    return fail(validationError('Email address is required.', 'MISSING_REQUIRED_FIELD'));
  }
  if (!password || password.length < 6) {
    return fail(
      validationError('Password must be at least 6 characters long.', 'WEAK_PASSWORD'),
    );
  }

  const clientRes = getSupabaseClient();
  if (!clientRes.ok) return fail(clientRes.error);

  try {
    const { data, error } = await clientRes.data.auth.signUp({
      email,
      password,
    });

    if (error) {
      return fail(normalizeSupabaseError(error, 'Unable to register donor account.'));
    }

    const needsEmailConfirmation = !data.session;
    let donorProfile: Donor | null = null;

    if (data.session && data.user && input.profile) {
      const profileRes = await createDonorProfile(input.profile);
      if (!profileRes.ok) {
        return fail(profileRes.error);
      }
      donorProfile = profileRes.data;
    }

    return ok({
      user: data.user ?? null,
      session: data.session ?? null,
      donorProfile,
      needsEmailConfirmation,
    });
  } catch (err) {
    return fail(normalizeSupabaseError(err, 'Registration request failed.'));
  }
}

export async function loginDonor(
  email: string,
  password: string,
): Promise<ApiResponse<AuthSessionResult>> {
  const trimmedEmail = email.trim();
  if (!trimmedEmail || !password) {
    return fail(
      validationError('Email and password are required.', 'MISSING_REQUIRED_FIELD'),
    );
  }

  const clientRes = getSupabaseClient();
  if (!clientRes.ok) return fail(clientRes.error);

  try {
    const { data, error } = await clientRes.data.auth.signInWithPassword({
      email: trimmedEmail,
      password,
    });

    if (error) {
      return fail(normalizeSupabaseError(error, 'Unable to sign in.'));
    }

    if (!data.user || !data.session) {
      return fail(validationError('No active session returned.', 'AUTH_SESSION_ERROR'));
    }

    return ok({
      user: data.user,
      session: data.session,
    });
  } catch (err) {
    return fail(normalizeSupabaseError(err, 'Sign-in request failed.'));
  }
}

export async function logoutDonor(): Promise<ApiResponse<null>> {
  const clientRes = getSupabaseClient();
  if (!clientRes.ok) return fail(clientRes.error);

  try {
    const { error } = await clientRes.data.auth.signOut();
    if (error) {
      return fail(normalizeSupabaseError(error, 'Unable to sign out.'));
    }
    return ok(null);
  } catch (err) {
    return fail(normalizeSupabaseError(err, 'Sign-out request failed.'));
  }
}

export async function getCurrentUser(): Promise<ApiResponse<User | null>> {
  const clientRes = getSupabaseClient();
  if (!clientRes.ok) return fail(clientRes.error);

  try {
    const { data, error } = await clientRes.data.auth.getUser();
    if (error) {
      // Unauthenticated visitors simply have no current user
      if (error.message.toLowerCase().includes('auth session missing')) {
        return ok(null);
      }
      return fail(normalizeSupabaseError(error, 'Unable to verify current user.'));
    }

    return ok(data.user ?? null);
  } catch (err) {
    return fail(normalizeSupabaseError(err, 'Failed to fetch current user.'));
  }
}

export function subscribeToAuthChanges(
  callback: (user: User | null) => void,
): () => void {
  const clientRes = getSupabaseClient();
  if (!clientRes.ok) {
    return () => {};
  }

  const {
    data: { subscription },
  } = clientRes.data.auth.onAuthStateChange((_event, session) => {
    callback(session?.user ?? null);
  });

  return () => {
    subscription.unsubscribe();
  };
}
