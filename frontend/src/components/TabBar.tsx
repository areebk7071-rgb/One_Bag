import { HeartHandshake, Home, LayoutDashboard, LogIn, Search } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function TabBar() {
  const { user } = useAuth();
  const tabs = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/donors', label: 'Find', icon: Search },
    ...(user
      ? [{ to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard }]
      : [
          { to: '/register', label: 'Donate', icon: HeartHandshake },
          { to: '/login', label: 'Login', icon: LogIn },
        ]),
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-30 flex border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {tabs.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end
          className={({ isActive }) =>
            `flex min-h-[60px] flex-1 flex-col items-center justify-center gap-1 text-xs font-semibold ${
              isActive ? 'text-red-700' : 'text-slate-500'
            }`
          }
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
