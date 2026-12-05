import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { User } from '@supabase/supabase-js';
import {
  getCurrentUser,
  loginDonor,
  logoutDonor,
  registerDonor,
  subscribeToAuthChanges,
  supabaseEnv,
  type AuthSessionResult,
  type RegisterDonorInput,
  type RegisterDonorResult,
} from '../services';
import type { ApiResponse } from '../types';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<ApiResponse<AuthSessionResult>>;
  register: (input: RegisterDonorInput) => Promise<ApiResponse<RegisterDonorResult>>;
  logout: () => Promise<ApiResponse<null>>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(supabaseEnv.isConfigured);

  const refreshUser = useCallback(async () => {
    if (!supabaseEnv.isConfigured) {
      setUser(null);
      setLoading(false);
      return;
    }

    const res = await getCurrentUser();
    if (res.ok) {
      setUser(res.data);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!supabaseEnv.isConfigured) {
      setLoading(false);
      return;
    }

    let active = true;
    getCurrentUser().then((res) => {
      if (!active) return;
      if (res.ok) {
        setUser(res.data);
      }
      setLoading(false);
    });

    const unsubscribe = subscribeToAuthChanges((nextUser) => {
      if (!active) return;
      setUser(nextUser);
      setLoading(false);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const res = await loginDonor(email, password);
    if (res.ok) {
      setUser(res.data.user);
    }
    return res;
  }, []);

  const register = useCallback(async (input: RegisterDonorInput) => {
    const res = await registerDonor(input);
    if (res.ok && res.data.user && res.data.session) {
      setUser(res.data.user);
    }
    return res;
  }, []);

  const logout = useCallback(async () => {
    const res = await logoutDonor();
    if (res.ok) {
      setUser(null);
    }
    return res;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      login,
      register,
      logout,
      refreshUser,
    }),
    [user, loading, login, register, logout, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
