import {
  AlertCircle,
  CheckCircle2,
  HeartHandshake,
  Home,
  LayoutDashboard,
  LogIn,
  Search,
} from 'lucide-react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import oneBagMark from '../assets/onebag-mark.svg';
import { supabaseEnv } from '../services/supabase';

export function BaseLayout() {
  const desktopNavClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-red-50 text-red-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  const mobileTabClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium transition-colors ${
      isActive ? 'text-red-600' : 'text-slate-500 hover:text-slate-800'
    }`;

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2.5">
            <img src={oneBagMark} alt="OneBag" className="h-9 w-9 shrink-0" />
            <div className="leading-tight">
              <span className="block text-base font-bold tracking-tight text-slate-900">
                OneBag
              </span>
              <span className="block text-[11px] font-medium text-slate-500">
                Karachi Blood Network
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            <NavLink to="/" end className={desktopNavClass}>
              <Home className="h-4 w-4" />
              Home
            </NavLink>
            <NavLink to="/donors" className={desktopNavClass}>
              <Search className="h-4 w-4" />
              Donors
            </NavLink>
            <NavLink to="/register" className={desktopNavClass}>
              <HeartHandshake className="h-4 w-4" />
              Register
            </NavLink>
            <NavLink to="/login" className={desktopNavClass}>
              <LogIn className="h-4 w-4" />
              Login
            </NavLink>
            <NavLink to="/dashboard" className={desktopNavClass}>
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </NavLink>
          </nav>

          {/* Supabase Connection Indicator */}
          <div className="flex items-center">
            {supabaseEnv.isConfigured ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Supabase Ready
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
                <AlertCircle className="h-3.5 w-3.5" />
                Env Pending
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-4xl px-4 pt-5 pb-24 md:pt-8 md:pb-12">
        {!supabaseEnv.isConfigured && (
          <div
            role="status"
            className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900"
          >
            <p className="font-semibold">Supabase environment not configured yet</p>
            <p className="mt-1 text-amber-800">
              The app booted safely in unconfigured mode. Copy{' '}
              <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">
                frontend/.env.example
              </code>{' '}
              to{' '}
              <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">
                frontend/.env.local
              </code>{' '}
              and set <code className="font-mono">VITE_SUPABASE_URL</code> and{' '}
              <code className="font-mono">VITE_SUPABASE_ANON_KEY</code>.
            </p>
          </div>
        )}

        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 flex border-t border-slate-200 bg-white/95 backdrop-blur md:hidden"
      >
        <NavLink to="/" end className={mobileTabClass}>
          <Home className="h-4 w-4" />
          <span>Home</span>
        </NavLink>
        <NavLink to="/donors" className={mobileTabClass}>
          <Search className="h-4 w-4" />
          <span>Donors</span>
        </NavLink>
        <NavLink to="/register" className={mobileTabClass}>
          <HeartHandshake className="h-4 w-4" />
          <span>Register</span>
        </NavLink>
        <NavLink to="/login" className={mobileTabClass}>
          <LogIn className="h-4 w-4" />
          <span>Login</span>
        </NavLink>
        <NavLink to="/dashboard" className={mobileTabClass}>
          <LayoutDashboard className="h-4 w-4" />
          <span>Dashboard</span>
        </NavLink>
      </nav>
    </div>
  );
}
