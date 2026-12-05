# OneBag Backend (Supabase + PostgreSQL)

This directory contains the complete MVP backend for **OneBag** (Karachi Blood Donor Discovery).

## Structure

- `supabase/migrations/202612050001_create_donors_table.sql` — `public.donors` table, domain `CHECK` constraints (8 blood groups & 18 Karachi neighbourhoods), performance indexes, and `updated_at` trigger.
- `supabase/migrations/202612050002_rls_and_search_rpc.sql` — Row Level Security (RLS), minimum-privilege grants, hardened `public.search_public_donors(...)` RPC (`SECURITY DEFINER`, pinned `search_path`), and server-clock `confirm_my_availability()` / `update_my_availability(boolean)` RPCs.
- `supabase/seed.sql` — 15 clearly marked fictional demo donor records (`is_demo = true`, reserved `0300-0000001`–`0300-0000015`) covering all 8 blood groups, Karachi areas, mixed availability, and mixed consent states.
- `supabase/verify_rls_and_rpc.sql` — Rolled-back verification queries for testing RLS and RPC filtering in Supabase SQL Editor.

## Step-by-Step Setup in Supabase

1. **Create a Supabase project** at [supabase.com](https://supabase.com).
2. **Apply Migrations** in **SQL Editor → New Query** in order:
   1. Run `supabase/migrations/202612050001_create_donors_table.sql`
   2. Run `supabase/migrations/202612050002_rls_and_search_rpc.sql`
3. **Seed Demo Data**:
   - Run `supabase/seed.sql` in the SQL Editor.
4. **Configure Email/Password Auth (Hackathon Demo Setting)**:
   - Open **Authentication → Providers → Email**.
   - Ensure **Enable Email provider** is ON.
   - *(Recommended for instant 3-hour competition testing)* Toggle **OFF** **Confirm email** so newly registered donors receive an active session immediately after sign-up.
5. **Connect Frontend Environment Variables**:
   - Open **Project Settings → API** and copy the **Project URL** and **anon public** key into `frontend/.env.local` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
   - **Never** copy or expose `service_role` in `frontend/`.

## Optional CLI Deployment

```bash
supabase link --project-ref <your-project-ref>
supabase db push
```
