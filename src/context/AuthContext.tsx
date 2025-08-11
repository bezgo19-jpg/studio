'use client';

import { createContext, useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import type { Butcher } from '@/lib/types';
import { butchers, checkCredentials } from '@/lib/data';

interface AuthContextType {
  isAuthenticated: boolean;
  user: Butcher | null;
  loading: boolean;
  login: (username: string, pass: string) => boolean;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  user: null,
  loading: true,
  login: () => false,
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<Butcher | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  const handleAuth = useCallback(() => {
    try {
      const storedButcherId = localStorage.getItem('butcherId');
      if (storedButcherId) {
        const foundUser = butchers.find((b) => b.id === storedButcherId);
        if (foundUser) {
          setUser(foundUser);
          if (pathname === '/') {
            router.replace('/orders');
          }
        } else {
          // Invalid ID in storage
          localStorage.removeItem('butcherId');
          setUser(null);
          if (pathname !== '/') {
            router.replace('/');
          }
        }
      } else {
        // No stored ID
        setUser(null);
        if (pathname !== '/') {
          router.replace('/');
        }
      }
    } catch (error) {
        // localStorage not available
        setUser(null);
    } finally {
      setLoading(false);
    }
  }, [router, pathname]);


  useEffect(() => {
    handleAuth();
  }, [handleAuth]);
  

  const login = (username: string, pass: string): boolean => {
    const foundUser = checkCredentials(username, pass);
    if (foundUser) {
      localStorage.setItem('butcherId', foundUser.id);
      setUser(foundUser);
      router.push('/orders');
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('butcherId');
    setUser(null);
    router.push('/');
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!user, user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
