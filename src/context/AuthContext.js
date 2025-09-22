import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('auth_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem('auth_user', JSON.stringify(user));
  }, [user]);

  const login = useCallback(async (email, password) => {
    // Mock auth: accept any non-empty credentials
    if (!email || !password) throw new Error('Email and password are required');
    const mockUser = { id: 1, email, name: email.split('@')[0], role: email.includes('admin') ? 'admin' : 'customer' };
    setUser(mockUser);
    return mockUser;
  }, []);

  const signup = useCallback(async (name, email, password) => {
    if (!name || !email || !password) throw new Error('All fields are required');
    const mockUser = { id: 2, email, name, role: 'customer' };
    setUser(mockUser);
    return mockUser;
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const value = useMemo(() => ({ user, login, signup, logout, isAuthenticated: !!user }), [user, login, signup, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
