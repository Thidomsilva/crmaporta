
'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User as FirebaseUser, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { User } from '@/lib/types';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { addUser, getUsers } from '@/services/userService';

interface AuthContextType {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<any>;
  signup: (email: string, pass: string, name: string) => Promise<any>;
  logout: () => Promise<any>;
  loginWithGoogle: () => Promise<any>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  firebaseUser: null,
  loading: true,
  login: async () => {},
  signup: async () => {},
  logout: async () => {},
  loginWithGoogle: async () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        // Get user profile from Firestore
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setUser({ id: userDoc.id, ...userDoc.data() } as User);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);
  
  const login = (email: string, pass: string) => {
    return signInWithEmailAndPassword(auth, email, pass);
  }

  const signup = async (email: string, pass: string, name: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
    
    // Create user profile in firestore
    const newUser: Omit<User, 'id'> = {
        name,
        email,
        role: 'Member', // Default role
        avatar: `https://placehold.co/40x40/c5e624/111111.png?text=${name.charAt(0)}`
    };

    const userDocRef = doc(db, 'users', userCredential.user.uid);
    await setDoc(userDocRef, newUser);
    setUser({ id: userCredential.user.uid, ...newUser } as User);
  }
  
  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    const gUser = result.user;
    
    const userDocRef = doc(db, 'users', gUser.uid);
    const userDoc = await getDoc(userDocRef);

    if (!userDoc.exists()) {
        // Create user profile in firestore if it doesn't exist
        const newUser: Omit<User, 'id'> = {
            name: gUser.displayName || 'Usuário',
            email: gUser.email!,
            role: 'Member', // Default role
            avatar: gUser.photoURL || `https://placehold.co/40x40/c5e624/111111.png?text=${gUser.displayName?.charAt(0)}`
        };
        await setDoc(userDocRef, newUser);
        setUser({ id: gUser.uid, ...newUser } as User);
    } else {
        setUser({ id: userDoc.id, ...userDoc.data() } as User);
    }
  };


  const logout = () => {
    return signOut(auth);
  }

  return (
    <AuthContext.Provider value={{ user, firebaseUser, loading, login, signup, logout, loginWithGoogle }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
