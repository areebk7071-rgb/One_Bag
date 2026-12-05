-- OneBag Migration 0001: Donors Schema, Domain Constraints, Indexes, and Triggers
-- Idempotent migration for PostgreSQL / Supabase

-- 1. Core Donors Table
CREATE TABLE IF NOT EXISTS public.donors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  blood_group TEXT NOT NULL,
  phone TEXT NOT NULL,
  area TEXT NOT NULL,
  availability BOOLEAN NOT NULL DEFAULT true,
  contact_consent BOOLEAN NOT NULL DEFAULT false,
  is_demo BOOLEAN NOT NULL DEFAULT false,
  last_confirmed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT chk_donors_full_name_nonempty
    CHECK (char_length(trim(full_name)) >= 2 AND char_length(full_name) <= 100),

  CONSTRAINT chk_donors_phone_nonempty
    CHECK (char_length(trim(phone)) >= 7 AND char_length(phone) <= 20),

  CONSTRAINT chk_donors_blood_group
    CHECK (blood_group IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),

  CONSTRAINT chk_donors_area
    CHECK (
      area IN (
        'Gulshan-e-Iqbal',
        'Gulistan-e-Jauhar',
        'North Nazimabad',
        'Federal B Area',
        'Saddar',
        'Clifton',
        'DHA',
        'Korangi',
        'Malir',
        'PECHS',
        'Nazimabad',
        'Lyari',
        'Orangi Town',
        'Shah Faisal Colony',
        'Bahria Town Karachi',
        'Scheme 33',
        'North Karachi',
        'Landhi'
      )
    ),

  -- Real donor records must be linked to an authenticated user; demo rows may omit user_id
  CONSTRAINT chk_donors_user_or_demo
    CHECK (user_id IS NOT NULL OR is_demo = true)
);

-- 2. Performance Indexes for Discovery and Profile Lookup
CREATE INDEX IF NOT EXISTS idx_donors_user_id
  ON public.donors (user_id);

CREATE INDEX IF NOT EXISTS idx_donors_discovery
  ON public.donors (blood_group, area, availability);

CREATE INDEX IF NOT EXISTS idx_donors_last_confirmed_at
  ON public.donors (last_confirmed_at DESC);

-- 3. Automatic updated_at Trigger
CREATE OR REPLACE FUNCTION public.set_donors_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_donors_set_updated_at ON public.donors;
CREATE TRIGGER trg_donors_set_updated_at
  BEFORE UPDATE ON public.donors
  FOR EACH ROW
  EXECUTE FUNCTION public.set_donors_updated_at();
