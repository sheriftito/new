import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  username: string;
  role: 'admin' | 'accountant' | 'viewer';
  name: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string, role: 'admin' | 'accountant' | 'viewer') => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (username: string, password: string, role: 'admin' | 'accountant' | 'viewer') => {
    // TODO: remove mock functionality
    console.log('Login attempt:', username, password);
    setUser({
      id: '1',
      username,
      role,
      name: 'أحمد محمد',
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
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
