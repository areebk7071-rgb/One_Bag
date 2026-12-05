import { useState } from 'react';
import { LogOut, Menu, X } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import oneBagMark from '../assets/onebag-mark.svg';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';

export function Navbar() {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-red-50 text-red-700'
        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
    }`;

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
      isActive ? 'bg-red-50 text-red-700' : 'text-slate-800 hover:bg-slate-100'
    }`;

  const handleLogout = async () => {
    setLoggingOut(true);
    const res = await logout();
    setLoggingOut(false);
    setMobileOpen(false);
    if (res.ok) {
      showToast('Signed out successfully.', 'success');
      navigate('/');
    } else {
      showToast(res.error.message, 'error');
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 focus:outline-none"
        >
          <img src={oneBagMark} alt="OneBag" className="h-9 w-9 shrink-0" />
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-slate-900">
              OneBag
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
              Karachi Donor Network
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          <NavLink to="/donors" className={navLinkClass}>
            Find Donors
          </NavLink>

          {user ? (
            <>
              <NavLink to="/dashboard" className={navLinkClass}>
                Dashboard
              </NavLink>
              <button
                type="button"
                disabled={loggingOut}
                onClick={() => void handleLogout()}
                className="ml-1 inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/register" className={navLinkClass}>
                Become a Donor
              </NavLink>
              <NavLink
                to="/login"
                className="ml-1 inline-flex min-h-[44px] items-center rounded-xl bg-red-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-800"
              >
                Login
              </NavLink>
            </>
          )}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <NavLink
              to="/donors"
              onClick={() => setMobileOpen(false)}
              className={mobileLinkClass}
            >
              Find Donors
            </NavLink>

            {user ? (
              <>
                <NavLink
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className={mobileLinkClass}
                >
                  Dashboard
                </NavLink>
                <button
                  type="button"
                  disabled={loggingOut}
                  onClick={() => void handleLogout()}
                  className="flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-60"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className={mobileLinkClass}
                >
                  Become a Donor
                </NavLink>
                <NavLink
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className={mobileLinkClass}
                >
                  Login
                </NavLink>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
