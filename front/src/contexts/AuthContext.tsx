'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Session } from '@/types';
import { storage, generateId, hashPassword } from '@/lib/storage';

type AuthContextType = {
  user: Omit<User, 'passwordHash'> | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Omit<User, 'passwordHash'> | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const session = storage.getSession();
    if (session && new Date(session.expiresAt) > new Date()) {
      const users = storage.getUsers();
      const foundUser = users.find((u) => u.id === session.userId);
      if (foundUser) {
        const { passwordHash: _, ...userWithoutPassword } = foundUser;
        setUser(userWithoutPassword);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const users = storage.getUsers();
    const foundUser = users.find((u) => u.email === email);

    if (!foundUser) {
      return { success: false, error: 'メールアドレスまたはパスワードが間違っています' };
    }

    if (foundUser.passwordHash !== hashPassword(password)) {
      return { success: false, error: 'メールアドレスまたはパスワードが間違っています' };
    }

    const session: Session = {
      userId: foundUser.id,
      email: foundUser.email,
      name: foundUser.name,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    };
    storage.setSession(session);

    const { passwordHash: _, ...userWithoutPassword } = foundUser;
    setUser(userWithoutPassword);

    return { success: true };
  };

  const signup = async (name: string, email: string, password: string) => {
    const users = storage.getUsers();

    if (users.some((u) => u.email === email)) {
      return { success: false, error: 'このメールアドレスは既に使用されています' };
    }

    const newUser: User = {
      id: generateId(),
      email,
      name,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
    };

    storage.setUsers([...users, newUser]);

    const session: Session = {
      userId: newUser.id,
      email: newUser.email,
      name: newUser.name,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    };
    storage.setSession(session);

    const { passwordHash: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);

    return { success: true };
  };

  const logout = () => {
    storage.clearSession();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
