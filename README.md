# OneBag — Karachi Blood Donor Discovery

**Vibe Forge 2026 (Track B: Code for Karachi / Healthcare)**  
**Current Stage:** Foundation Stage (Frontend scaffold, strict TypeScript contracts, routing, and safe Supabase initialization)

OneBag connects families searching for blood donors in **Karachi, Pakistan** with willing, consenting donors in their neighbourhood.

## Directory Structure

```text
onebag/
├── frontend/
│   ├── src/
│   │   ├── assets/          # Brand mark SVG
│   │   ├── components/      # Reusable loading, error, and empty state components
│   │   ├── hooks/           # Shared async state hook
│   │   ├── layouts/         # Mobile-responsive BaseLayout with header & bottom tabs
│   │   ├── pages/           # Placeholder routes: /, /donors, /register, /login, /dashboard
│   │   ├── services/        # Safe Supabase client (supabase.ts)
│   │   ├── types/           # Strict TS types (blood, karachi, donor, api)
│   │   └── utils/           # Environment configuration helper
│   ├── public/              # Static favicon
│   ├── .env.example
│   ├── index.html
│   ├── vite.config.ts       # React + @tailwindcss/vite
│   ├── tsconfig.json
│   └── package.json
├── backend/
│   ├── supabase/
│   │   ├── migrations/      # Ready for Prompt 2 SQL schema, RLS & RPCs
│   │   ├── functions/       # Ready for optional Edge Functions
│   │   └── seed.sql         # Ready for Prompt 2 Karachi seed data
│   └── README.md
├── .env.example
├── README.md
└── .gitignore
```

## Required Environment Variables

| Variable | Location | Description |
| :--- | :--- | :--- |
| `VITE_SUPABASE_URL` | `frontend/.env.local` (or Vercel) | Your Supabase project URL (`https://<ref>.supabase.co`) |
| `VITE_SUPABASE_ANON_KEY` | `frontend/.env.local` (or Vercel) | Your Supabase public `anon` key (never use `service_role` in frontend) |

Both [`.env.example`](./.env.example) and [`frontend/.env.example`](./frontend/.env.example) document these variables.

## Local Setup Instructions

### 1. Install Frontend Dependencies
```bash
cd frontend
npm install
```

### 2. Connect a Supabase Project
1. Create a project at [supabase.com](https://supabase.com).
2. Open **Project Settings → API** and copy your **Project URL** and **anon public key**.
3. Create `frontend/.env.local` from the template:
   ```bash
   cp .env.example .env.local
   ```
4. Paste your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` into `frontend/.env.local`.

> Note: If environment variables are not configured yet, OneBag still boots safely without crashing and displays a non-blocking setup status notice.

### 3. Run & Verify Locally
```bash
cd frontend
npm run dev      # Start Vite dev server
npm run build    # Run tsc --noEmit and Vite production build
```

## Ready for Prompt 2 (Backend Development)
- `backend/supabase/` structure is initialized and documented.
- Frontend shared contracts (`BloodGroup`, `KarachiNeighbourhood`, `Donor`, `DonorPublicListing`, `DonorSearchFilters`, `ApiResponse<T>`) are ready for PostgreSQL schema alignment and RPC service implementation.
