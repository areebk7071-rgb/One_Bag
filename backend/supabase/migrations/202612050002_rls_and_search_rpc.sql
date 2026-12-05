-- OneBag Migration 0002: Row Level Security, Privilege Hardening, and RPC Functions
-- Idempotent migration for PostgreSQL / Supabase

-- 1. Enable Row Level Security & Harden Table Privileges
ALTER TABLE public.donors ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.donors FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.donors TO authenticated;

-- 2. Strict Owner-Scoped RLS Policies (wrapped auth.uid() for optimal query plan)
DROP POLICY IF EXISTS "donors_select_own" ON public.donors;
CREATE POLICY "donors_select_own"
  ON public.donors
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "donors_insert_own" ON public.donors;
CREATE POLICY "donors_insert_own"
  ON public.donors
  FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id AND is_demo = false);

DROP POLICY IF EXISTS "donors_update_own" ON public.donors;
CREATE POLICY "donors_update_own"
  ON public.donors
  FOR UPDATE
  TO authenticated
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id AND is_demo = false);

-- 3. Hardened Public Discovery RPC
-- Allows unauthenticated (anon) and authenticated visitors to search consenting donors
-- without exposing user_id, email addresses, or unconsented records.
CREATE OR REPLACE FUNCTION public.search_public_donors(
  p_blood_group TEXT DEFAULT NULL,
  p_area TEXT DEFAULT NULL,
  p_only_available BOOLEAN DEFAULT TRUE
)
RETURNS TABLE (
  id UUID,
  full_name TEXT,
  blood_group TEXT,
  area TEXT,
  availability BOOLEAN,
  last_confirmed_at TIMESTAMPTZ,
  phone TEXT,
  is_demo BOOLEAN
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_blood_group TEXT := NULLIF(trim(COALESCE(p_blood_group, '')), '');
  v_area TEXT := NULLIF(trim(COALESCE(p_area, '')), '');
  v_only_available BOOLEAN := COALESCE(p_only_available, true);
BEGIN
  IF v_blood_group IS NOT NULL AND v_blood_group NOT IN (
    'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'
  ) THEN
    RAISE EXCEPTION 'Invalid blood group filter: %', v_blood_group
      USING ERRCODE = '23514';
  END IF;

  IF v_area IS NOT NULL AND v_area NOT IN (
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
  ) THEN
    RAISE EXCEPTION 'Invalid Karachi area filter: %', v_area
      USING ERRCODE = '23514';
  END IF;

  RETURN QUERY
  SELECT
    d.id,
    d.full_name,
    d.blood_group,
    d.area,
    d.availability,
    d.last_confirmed_at,
    CASE WHEN d.contact_consent THEN d.phone ELSE NULL END AS phone,
    d.is_demo
  FROM public.donors d
  WHERE
    d.contact_consent = true
    AND (NOT v_only_available OR d.availability = true)
    AND (v_blood_group IS NULL OR d.blood_group = v_blood_group)
    AND (v_area IS NULL OR d.area = v_area)
  ORDER BY d.last_confirmed_at DESC;
END;
$$;

REVOKE ALL ON FUNCTION public.search_public_donors(TEXT, TEXT, BOOLEAN) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.search_public_donors(TEXT, TEXT, BOOLEAN) TO anon, authenticated;

-- 4. Server-Clock Availability Confirmation & Update RPCs for Authenticated Donors
-- Ensures last_confirmed_at uses PostgreSQL now() and never fabricates confirmations.
CREATE OR REPLACE FUNCTION public.confirm_my_availability()
RETURNS public.donors
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_uid UUID := (SELECT auth.uid());
  v_row public.donors%ROWTYPE;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required to confirm availability.'
      USING ERRCODE = '42501';
  END IF;

  UPDATE public.donors
  SET last_confirmed_at = now()
  WHERE user_id = v_uid
  RETURNING * INTO v_row;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Donor profile not found for the signed-in user.'
      USING ERRCODE = 'P0002';
  END IF;

  RETURN v_row;
END;
$$;

REVOKE ALL ON FUNCTION public.confirm_my_availability() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.confirm_my_availability() TO authenticated;

CREATE OR REPLACE FUNCTION public.update_my_availability(p_availability BOOLEAN)
RETURNS public.donors
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_uid UUID := (SELECT auth.uid());
  v_row public.donors%ROWTYPE;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required to update availability.'
      USING ERRCODE = '42501';
  END IF;

  IF p_availability IS NULL THEN
    RAISE EXCEPTION 'Availability flag cannot be null.'
      USING ERRCODE = '23514';
  END IF;

  UPDATE public.donors
  SET
    availability = p_availability,
    last_confirmed_at = CASE WHEN p_availability THEN now() ELSE last_confirmed_at END
  WHERE user_id = v_uid
  RETURNING * INTO v_row;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Donor profile not found for the signed-in user.'
      USING ERRCODE = 'P0002';
  END IF;

  RETURN v_row;
END;
$$;

REVOKE ALL ON FUNCTION public.update_my_availability(BOOLEAN) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.update_my_availability(BOOLEAN) TO authenticated;
