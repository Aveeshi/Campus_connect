import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  token: string | null;
  karmaPoints: number;
  ownedPerks: string[];
  login: (token: string, name: string, role: string, karmaPoints: number, ownedPerks: string[]) => void;
  updateKarma: (kp: number) => void;
  updatePerks: (perks: string[]) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('token') || null;
  });

  const [karmaPoints, setKarmaPoints] = useState<number>(() => {
    return Number(localStorage.getItem('karmaPoints')) || 0;
  });

  const [ownedPerks, setOwnedPerks] = useState<string[]>(() => {
    const saved = localStorage.getItem('ownedPerks');
    return saved ? JSON.parse(saved) : [];
  });

  const login = (newToken: string, name: string, role: string, kp: number, perks: string[]) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('userName', name);
    localStorage.setItem('role', role);
    localStorage.setItem('karmaPoints', kp.toString());
    localStorage.setItem('ownedPerks', JSON.stringify(perks));
    setToken(newToken);
    setKarmaPoints(kp);
    setOwnedPerks(perks);
  };

  const updateKarma = (kp: number) => {
    localStorage.setItem('karmaPoints', kp.toString());
    setKarmaPoints(kp);
  };

  const updatePerks = (perks: string[]) => {
    localStorage.setItem('ownedPerks', JSON.stringify(perks));
    setOwnedPerks(perks);
  };

  const logout = () => {
    localStorage.clear();
    setToken(null);
    setKarmaPoints(0);
    setOwnedPerks([]);
  };

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated: !!token, 
      token, 
      karmaPoints, 
      ownedPerks, 
      login, 
      updateKarma,
      updatePerks,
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
