import type { ApiError, ApiResponse } from '../types';

interface SupabaseLikeError {
  code?: string;
  message?: string;
  details?: string;
  hint?: string;
  status?: number;
}

export function ok<T>(data: T): ApiResponse<T> {
  return { ok: true, data, error: null };
}

export function fail<T>(error: ApiError): ApiResponse<T> {
  return { ok: false, data: null, error };
}

export function validationError(message: string, code = 'VALIDATION_ERROR'): ApiError {
  return { code, message };
}

export function normalizeSupabaseError(
  err: unknown,
  fallbackMessage = 'An unexpected server error occurred.',
): ApiError {
  if (!err || typeof err !== 'object') {
    return {
      code: 'UNKNOWN_ERROR',
      message: typeof err === 'string' && err.trim() ? err : fallbackMessage,
    };
  }

  const raw = err as SupabaseLikeError;
  const code = raw.code ?? '';
  const message = raw.message ?? fallbackMessage;
  const details = raw.details;
  const combined = `${message} ${details ?? ''}`.toLowerCase();

  // Network / fetch errors
  if (
    combined.includes('failed to fetch') ||
    combined.includes('networkerror') ||
    combined.includes('network request failed')
  ) {
    return {
      code: 'NETWORK_ERROR',
      message: 'Unable to connect to the server. Please check your internet connection.',
      details: message,
    };
  }

  // PostgreSQL unique constraint violation (duplicate donor profile)
  if (code === '23505') {
    return {
      code: 'DUPLICATE_DONOR_PROFILE',
      message: 'A donor profile already exists for this account.',
      details,
    };
  }

  // PostgreSQL check constraint violation
  if (code === '23514') {
    if (combined.includes('blood_group') || combined.includes('blood group')) {
      return {
        code: 'INVALID_BLOOD_GROUP',
        message: 'Please select a valid blood group (A+, A-, B+, B-, AB+, AB-, O+, O-).',
        details,
      };
    }
    if (combined.includes('area')) {
      return {
        code: 'INVALID_KARACHI_AREA',
        message: 'Please select a valid Karachi neighbourhood.',
        details,
      };
    }
    if (combined.includes('full_name')) {
      return {
        code: 'MISSING_REQUIRED_FIELD',
        message: 'Full name must be between 2 and 100 characters.',
        details,
      };
    }
    if (combined.includes('phone')) {
      return {
        code: 'MISSING_REQUIRED_FIELD',
        message: 'Please provide a valid contact phone number.',
        details,
      };
    }
    return {
      code: 'VALIDATION_CONSTRAINT_ERROR',
      message: 'Submitted data failed database validation.',
      details: message,
    };
  }

  // PostgreSQL RLS / privilege violation
  if (code === '42501') {
    return {
      code: 'UNAUTHORIZED_OPERATION',
      message: 'You are not authorized to access or modify this donor profile.',
      details: message,
    };
  }

  // PostgreSQL foreign key violation
  if (code === '23503') {
    return {
      code: 'AUTH_REFERENCE_ERROR',
      message: 'Your session is invalid or expired. Please log in again.',
      details,
    };
  }

  // Not found (PostgreSQL P0002 or PostgREST PGRST116)
  if (code === 'P0002' || code === 'PGRST116') {
    return {
      code: 'NOT_FOUND',
      message: 'Donor profile not found.',
      details: message,
    };
  }

  // Supabase Auth error mappings
  if (code === 'invalid_credentials' || combined.includes('invalid login credentials')) {
    return {
      code: 'INVALID_CREDENTIALS',
      message: 'Incorrect email or password.',
      details: message,
    };
  }

  if (code === 'email_not_confirmed' || combined.includes('email not confirmed')) {
    return {
      code: 'EMAIL_NOT_CONFIRMED',
      message: 'Please verify your email address before logging in.',
      details: message,
    };
  }

  if (code === 'user_already_exists' || combined.includes('user already registered')) {
    return {
      code: 'USER_ALREADY_EXISTS',
      message: 'An account with this email already exists. Please log in instead.',
      details: message,
    };
  }

  if (code === 'weak_password') {
    return {
      code: 'WEAK_PASSWORD',
      message: 'Password must be at least 6 characters long.',
      details: message,
    };
  }

  return {
    code: code || 'DATABASE_ERROR',
    message,
    details,
  };
}
