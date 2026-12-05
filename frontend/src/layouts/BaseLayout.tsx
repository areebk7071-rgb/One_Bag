import { AlertCircle } from 'lucide-react';
import { Outlet } from 'react-router-dom';
import { TabBar } from '../components/TabBar';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { supabaseEnv } from '../services';

export function BaseLayout() {
  return (
    <div className="flex min-h-dvh flex-col bg-slate-50 pb-[calc(60px+env(safe-area-inset-bottom))] text-slate-900 md:pb-0">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:py-8">
        {!supabaseEnv.isConfigured && (
          <div
            role="alert"
            className="mb-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 sm:text-sm"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
              <div>
                <p className="font-bold">Supabase connection is not configured</p>
                <p className="mt-1 text-amber-900">
                  Set <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-xs">VITE_SUPABASE_URL</code>{' '}
                  and{' '}
                  <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-xs">VITE_SUPABASE_ANON_KEY</code>{' '}
                  in <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-xs">frontend/.env.local</code>{' '}
                  and restart the Vite server to enable live donor discovery and authentication.
                </p>
              </div>
            </div>
          </div>
        )}

        <Outlet />
      </main>

      <Footer />
      <TabBar />
    </div>
  );
}
