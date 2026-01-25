import React, { createContext, useState, useContext, ReactNode } from 'react';
import { getUserByEmail } from '../api';
import { login as apiLogin } from '../api';

type AuthContextType = {
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  currentUser: { id: number; username: string; email: string } | null;
};

const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  login: async () => false,
  logout: () => {},
  isLoading: false,
  currentUser: null,
});

export const useAuth = () => useContext(AuthContext);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ id: number; username: string; email: string } | null>(null);

  // Database authentication
const login = async (email: string, password: string) => {
  setIsLoading(true);
  try {
    console.log('🔐 Logging in with:', email);
    const user = await apiLogin(email, password);
    console.log('✅ API returned user:', user);

    if (!user || !user.id) {
      console.error('❌ Invalid credentials or user not found.');
      return false;
    }

    setIsLoggedIn(true);
    setCurrentUser({ id: user.id, username: user.username, email: user.email });
    return true;
  } catch (error) {
    console.error('Login error:', error);
    return false;
  } finally {
    setIsLoading(false);
  }
};


  const logout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout, isLoading, currentUser }}>
      {children}
    </AuthContext.Provider>
  );
};
