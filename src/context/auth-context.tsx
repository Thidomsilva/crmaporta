
'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User } from '@/lib/types'; // Make sure this path is correct
import { getUsers } from '@/services/userService'; // Import your user service

interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const findUser = async () => {
      try {
        // This is a simplified auth simulation.
        // In a real app, you'd get the current logged-in user's email
        // from an auth provider like Firebase Auth, Clerk, etc.
        const currentUserEmail = 'thiago@sagacy.com.br';
        const allUsers = await getUsers();
        const foundUser = allUsers.find(u => u.email === currentUserEmail);
        
        setUser(foundUser || null);
      } catch (error) {
        console.error("Failed to fetch user:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    findUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
