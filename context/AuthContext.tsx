import React, { createContext, useState, useContext, ReactNode } from 'react';
import { getUserByEmail } from '../api';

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
      // Attempt to find user by email
      const user = await getUserByEmail(email);
      
      if (user && user.password === password) { // In a real app, use bcrypt to compare hashed passwords
        setIsLoggedIn(true);
        setCurrentUser({
          id: user.id,
          username: user.username,
          email: user.email
        });
        return true;
      }
      return false;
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
