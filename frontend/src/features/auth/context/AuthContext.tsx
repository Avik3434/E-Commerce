import {
  useCallback,
  useMemo,
  useEffect,
  createContext,
  useState,
  type ReactNode,
} from 'react';

import type { AuthContextType } from '../types/auth.types';
import {
  login as loginApi,
  logout as logoutApi,
  getMe,
} from "../../../api/auth.api"

import { refreshOnce } from '../../../api/axios';
import { clearToken, setOnExpired } from '../../../api/tokenStore';

import type { AuthUser, LoginPayload } from '../../../api/auth.api';

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const isAuthenticated = user !== null;

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        await refreshOnce();

        const result = await getMe();
        setUser(result.user);
      } catch {
        clearToken();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  useEffect(() => {
    setOnExpired(() => setUser(null))
    return () => setOnExpired(null);
  }, []);

  const login = useCallback(async (data: LoginPayload) => {
    const result = await loginApi(data);
    setUser(result.user)
  }, [])

  const logout = useCallback(async () => {
    try {
      await logoutApi();
    } finally {
      clearToken()
      setUser(null)
    }
  }, []);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      isAuthenticated,
      isLoading,
      login,
      logout,
    }),
    [user, isAuthenticated, isLoading, login, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
