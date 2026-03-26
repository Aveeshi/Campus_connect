import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  token: string | null;
  name: string | null;
  role: string | null;
  karmaPoints: number;
  ownedPerks: string[];
  status: string | null;
  login: (token: string, name: string, role: string, karmaPoints: number, ownedPerks: string[], status: string) => void;
  updateKarma: (kp: number) => void;
  updatePerks: (perks: string[]) => void;
  updateName: (newName: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('token') || null;
  });

  const [name, setName] = useState<string | null>(() => {
    return localStorage.getItem('userName') || null;
  });

  const [role, setRole] = useState<string | null>(() => {
    return localStorage.getItem('role') || null;
  });

  const [karmaPoints, setKarmaPoints] = useState<number>(() => {
    return Number(localStorage.getItem('karmaPoints')) || 0;
  });

  const [ownedPerks, setOwnedPerks] = useState<string[]>(() => {
    const saved = localStorage.getItem('ownedPerks');
    return saved ? JSON.parse(saved) : [];
  });

  const [status, setStatus] = useState<string | null>(() => {
    return localStorage.getItem('status') || null;
  });

  const login = (newToken: string, name: string, role: string, kp: number, perks: string[], newStatus: string) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('userName', name);
    localStorage.setItem('role', role);
    localStorage.setItem('karmaPoints', kp.toString());
    localStorage.setItem('ownedPerks', JSON.stringify(perks));
    localStorage.setItem('status', newStatus);
    setToken(newToken);
    setName(name);
    setRole(role);
    setKarmaPoints(kp);
    setOwnedPerks(perks);
    setStatus(newStatus);
  };

  const updateKarma = (kp: number) => {
    localStorage.setItem('karmaPoints', kp.toString());
    setKarmaPoints(kp);
  };

  const updatePerks = (perks: string[]) => {
    localStorage.setItem('ownedPerks', JSON.stringify(perks));
    setOwnedPerks(perks);
  };

  const updateName = (newName: string) => {
    localStorage.setItem('userName', newName);
    setName(newName);
  };

  const logout = () => {
    localStorage.clear();
    localStorage.removeItem('status');
    setToken(null);
    setName(null);
    setRole(null);
    setKarmaPoints(0);
    setOwnedPerks([]);
    setStatus(null);
  };

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated: !!token, 
      token, 
      name,
      role,
      karmaPoints, 
      ownedPerks, 
      status,
      login, 
      updateKarma,
      updatePerks,
      updateName,
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
