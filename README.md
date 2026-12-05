# OneBag — Karachi Blood Donor Discovery

**The right donor. The right neighbourhood. Faster.**  
Built for **Vibe Forge 2026 (Track B: Code for Karachi / Healthcare)** using React, Vite, TypeScript, Tailwind CSS v4, and Supabase.

## Features

- **Landing Page (`/`)**: Clear OneBag mission, an interactive blood bag that shows which groups can give red cells to the patient, 3-step workflow, and self-reported availability notice.
- **Donor Discovery (`/donors`)**: Public (no-login) blood donor search with blood group filter, controlled Karachi neighbourhood filter, availability filter, compatible-group and same-zone widening, WhatsApp contact, shareable search links, URL query-param synchronization (`useSearchParams`), relative confirmation timestamps, and consent-gated phone reveal (`tel:` call link + copy, with calling disabled on `is_demo` profiles).
- **Donor Registration (`/register`)**: Email/password sign-up with Pakistani mobile validation (`03XX-XXXXXXX`), blood group & Karachi area selectors, and an unchecked-by-default explicit contact consent checkbox.
- **Donor Login (`/login`)**: Email/password sign-in redirecting authenticated donors to `/dashboard`.
- **Protected Donor Dashboard (`/dashboard`)**: Live `"Available to Donate"` switch, separate `"Confirm My Availability"` button refreshing server `last_confirmed_at`, profile editing with consent confirmation dialog, and logout.

## Directory Structure

```text
onebag/
├── frontend/
│   ├── src/
│   │   ├── assets/          # Brand SVG mark
│   │   ├── components/      # Navbar, Footer, DonorCard, ContactDonor, SearchFilters, etc.
│   │   ├── hooks/           # useAuth, useToast, useDonorSearch, useDonorProfile, useAsyncState
│   │   ├── layouts/         # BaseLayout
│   │   ├── pages/           # LandingPage, DonorsPage, RegisterPage, LoginPage, DashboardPage
│   │   ├── services/        # supabase, authService, donorService, discoveryService, errorNormalizer
│   │   ├── types/           # blood, karachi, donor, api
│   │   └── utils/           # env, time, validation
│   ├── public/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vercel.json
│   └── vite.config.ts
├── backend/
│   ├── supabase/
│   │   ├── migrations/      # 0001_create_donors_table.sql, 0002_rls_and_search_rpc.sql
│   │   ├── seed.sql         # 15 fictional demo donors (is_demo = true)
│   │   └── verify_rls_and_rpc.sql
│   └── README.md
├── .env.example
├── README.md
└── .gitignore
```

## Setup & Run Instructions

### 1. Supabase Backend Setup
1. Create a project at [supabase.com](https://supabase.com).
2. In **SQL Editor**, run:
   - `backend/supabase/migrations/202612050001_create_donors_table.sql`
   - `backend/supabase/migrations/202612050002_rls_and_search_rpc.sql`
   - `backend/supabase/seed.sql`
3. In **Authentication → Providers → Email**, keep email auth enabled (and disable **Confirm email** for instant hackathon demo sign-ups).

### 2. Frontend Setup
1. Install Node.js LTS (v20+ or v22+).
2. Configure environment variables:
   ```bash
   cd frontend
   cp .env.example .env.local
   ```
   Fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from **Supabase Project Settings → API**.
3. Install dependencies, verify build, and start the dev server:
   ```bash
   npm install
   npm run build
   npm run dev
   ```

### 3. Deploy to Vercel
- Connect your GitHub repository in Vercel with **Root Directory** set to `frontend`.
- Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to Vercel Environment Variables.
- `frontend/vercel.json` handles SPA routing rewrites for `/donors`, `/register`, `/login`, and `/dashboard`.

## Medical & Emergency Disclaimer
OneBag connects families with willing donors. Donor availability and blood compatibility must be confirmed directly with the donor and treating hospital. In an emergency, contact your hospital immediately.
