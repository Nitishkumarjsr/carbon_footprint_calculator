import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { localStorageService, User } from '../lib/localStorage';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signUp: (email: string, password: string, name: string) => Promise<{ error: string | null }>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing user in local storage
    const checkAuth = async () => {
      try {
        const currentUser = await localStorageService.getCurrentUser();
        setUser(currentUser);
      } catch (error) {
        console.error('Error checking auth:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const signUp = async (email: string, password: string, name: string) => {
    try {
      // Check if user already exists
      const existingUser = await localStorageService.getCurrentUser();
      if (existingUser && existingUser.email === email) {
        return { error: 'User already exists' };
      }

      // Create new user
      const newUser: User = {
        id: Date.now().toString(),
        email,
        name,
        created_at: new Date().toISOString(),
      };

      await localStorageService.setCurrentUser(newUser);
      setUser(newUser);
      return { error: null };
    } catch (error) {
      return { error: 'Failed to create account' };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      // For demo purposes, we'll create a user if they don't exist
      // In a real app, you'd validate credentials
      const existingUser = await localStorageService.getCurrentUser();
      
      if (existingUser && existingUser.email === email) {
        setUser(existingUser);
        return { error: null };
      }

      // Create user if they don't exist (demo behavior)
      const newUser: User = {
        id: Date.now().toString(),
        email,
        name: email.split('@')[0],
        created_at: new Date().toISOString(),
      };

      await localStorageService.setCurrentUser(newUser);
      setUser(newUser);
      return { error: null };
    } catch (error) {
      return { error: 'Failed to sign in' };
    }
  };

  const signOut = async () => {
    await localStorageService.clearCurrentUser();
    setUser(null);
  };

  const value = {
    user,
    loading,
    signUp,
    signIn,
    signOut,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
