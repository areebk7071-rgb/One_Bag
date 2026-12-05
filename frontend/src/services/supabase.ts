import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { ApiResponse } from '../types';
import { getFrontendEnvConfig } from '../utils/env';

export const supabaseEnv = getFrontendEnvConfig();

export const supabase: SupabaseClient | null = supabaseEnv.isConfigured
  ? createClient(supabaseEnv.supabaseUrl, supabaseEnv.supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export function getSupabaseClient(): ApiResponse<SupabaseClient> {
  if (!supabase) {
    return {
      ok: false,
      data: null,
      error: {
        code: 'SUPABASE_NOT_CONFIGURED',
        message: `Missing environment variables: ${supabaseEnv.missingVars.join(', ')}`,
      },
    };
  }

  return {
    ok: true,
    data: supabase,
    error: null,
  };
}
