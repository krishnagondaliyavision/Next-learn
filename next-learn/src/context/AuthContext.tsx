'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { User } from '@/types';

interface AuthResult {
  success: boolean;
  message: string;
}

interface AuthContextValue {
  currentUser: User | null;
  register: (name: string, email: string, password: string) => AuthResult;
  login: (email: string, password: string) => AuthResult;
  logout: () => void;
}

const USERS_STORAGE_KEY = 'next_learn_users';
const SESSION_STORAGE_KEY = 'next_learn_current_user';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedUsers = localStorage.getItem(USERS_STORAGE_KEY);
      if (savedUsers) {
        setUsers(JSON.parse(savedUsers) as User[]);
      }
      const savedSession = localStorage.getItem(SESSION_STORAGE_KEY);
      if (savedSession) {
        setCurrentUser(JSON.parse(savedSession) as User);
      }
    } catch {
      setUsers([]);
      setCurrentUser(null);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch {
      return;
    }
  }, [users, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (currentUser) {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch {
      return;
    }
  }, [currentUser, hydrated]);

  const register = (name: string, email: string, password: string): AuthResult => {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || !cleanEmail || password.length < 6) {
      return {
        success: false,
        message: 'Enter a valid name, email, and password (min 6 characters).',
      };
    }

    const exists = users.some((user) => user.email === cleanEmail);
    if (exists) {
      return {
        success: false,
        message: 'An account with this email already exists.',
      };
    }

    const newUser: User = {
      id: `${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      password,
      createdAt: new Date().toISOString(),
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true, message: 'Registration successful.' };
  };

  const login = (email: string, password: string): AuthResult => {
    const cleanEmail = email.trim().toLowerCase();
    const found = users.find(
      (user) => user.email === cleanEmail && user.password === password
    );

    if (!found) {
      return { success: false, message: 'Invalid email or password.' };
    }

    setCurrentUser(found);
    return { success: true, message: 'Logged in successfully.' };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
