import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '@/utils/types';

interface AuthContextType {
  user: User | null;
  login: (name: string) => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (name: string) => {
    // Mock driver details
    const role = name.toLowerCase() === 'admin' ? 'admin' : 'driver';
    
    const newUser: User = { 
      name, 
      isAuthenticated: true,
      driverId: role === 'admin' ? 'ADMIN-001' : `TUN-${Math.floor(Math.random() * 10000)}`,
      vehicleModel: role === 'admin' ? 'HQ Dashboard' : 'Mercedes-Benz Actros',
      licensePlate: role === 'admin' ? 'N/A' : '123 TN 4567',
      rating: 5.0,
      role
    };
    setUser(newUser);
    // We don't persist to AsyncStorage so it asks for login every time
  };

  const logout = async () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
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
