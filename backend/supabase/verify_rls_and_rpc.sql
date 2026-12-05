-- OneBag Backend Verification Script
-- Run in Supabase SQL Editor AFTER applying migrations 0001, 0002 and seed.sql.
-- Wrapped in a rolled-back transaction so test mutations leave no persistent test rows.

BEGIN;

-- 1. Check domain constraints reject invalid blood group and invalid area (expect errors if run standalone)
-- SELECT * FROM public.search_public_donors('INVALID', NULL, true); -- should raise 23514
-- SELECT * FROM public.search_public_donors(NULL, 'Invalid Area', true); -- should raise 23514

-- 2. Verify anon role can execute search_public_donors and NEVER sees unconsented or unavailable donors
SET LOCAL ROLE anon;

SELECT count(*) AS available_consented_count
FROM public.search_public_donors(NULL, NULL, true);

SELECT count(*) AS gulshan_o_pos_count
FROM public.search_public_donors('O+', 'Gulshan-e-Iqbal', true);

-- Verify unconsented demo donors (0300-0000014, 0300-0000015) are NEVER returned even when p_only_available = false
SELECT count(*) AS unconsented_leaked_count
FROM public.search_public_donors(NULL, NULL, false)
WHERE phone IN ('0300-0000014', '0300-0000015'); -- must be 0

-- Verify unavailable demo donors (0300-0000012, 0300-0000013) are excluded when p_only_available = true
SELECT count(*) AS unavailable_leaked_count
FROM public.search_public_donors(NULL, NULL, true)
WHERE phone IN ('0300-0000012', '0300-0000013'); -- must be 0

-- Verify direct table SELECT by anon is blocked by privilege revocation / RLS
-- SELECT * FROM public.donors; -- must fail with permission denied

RESET ROLE;
ROLLBACK;
