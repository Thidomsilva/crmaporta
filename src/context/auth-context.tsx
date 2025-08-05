
'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User as FirebaseUser, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { User } from '@/lib/types';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc, setDoc, collection, query, where, getDocs, updateDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

interface AuthContextType {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<any>;
  signup: (email: string, pass: string, name: string) => Promise<any>;
  logout: () => Promise<any>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  firebaseUser: null,
  loading: true,
  login: async () => {},
  signup: async () => {},
  logout: async () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        // Get user profile from Firestore
        const userQuery = query(collection(db, 'users'), where("authId", "==", user.uid));
        const userQuerySnapshot = await getDocs(userQuery);
        
        if (!userQuerySnapshot.empty) {
            const userDoc = userQuerySnapshot.docs[0];
            setUser({ id: userDoc.id, ...userDoc.data() } as User);
        }

      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);
  
  const login = async (email: string, pass: string) => {
    try {
        return await signInWithEmailAndPassword(auth, email, pass);
    } catch(error: any) {
        if(error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
            const usersRef = collection(db, 'users');
            const q = query(usersRef, where("email", "==", email));
            const querySnapshot = await getDocs(q);
            if (!querySnapshot.empty) {
                 toast({
                    title: 'Conta não ativada',
                    description: 'Seu e-mail foi convidado. Por favor, vá para a página de "Cadastre-se" para criar sua senha e ativar sua conta.',
                    variant: 'destructive',
                    duration: 7000,
                })
            } else {
                 toast({
                    title: 'Falha no login',
                    description: 'E-mail ou senha inválidos.',
                    variant: 'destructive'
                })
            }
        } else {
             toast({
                title: 'Falha no login',
                description: 'Verifique seu e-mail e senha.',
                variant: 'destructive'
            })
        }
        throw error;
    }
  }

  const signup = async (email: string, pass: string, name: string) => {
    // 1. Check if user with this email is pre-registered in the 'users' collection
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where("email", "==", email));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
        throw new Error("Este e-mail não foi convidado. Fale com seu gestor.");
    }
    
    const userDoc = querySnapshot.docs[0];
    const userData = userDoc.data() as User;
    
    // Check if the authId field already exists, which means the user has already signed up
    if (userData.authId) {
        throw new Error("Um usuário com este e-mail já se cadastrou.");
    }

    // 2. If pre-registered, create the user in Firebase Auth
    let userCredential;
    try {
        userCredential = await createUserWithEmailAndPassword(auth, email, pass);
    } catch (error: any) {
        if (error.code === 'auth/email-already-in-use') {
            // This case handles if the user was created in Auth but Firestore update failed.
            // We can try to log them in to get their credential and proceed.
            try {
                userCredential = await signInWithEmailAndPassword(auth, email, pass);
            } catch (signInError) {
                 throw new Error("Este e-mail já está em uso, mas a senha está incorreta. Se você já se cadastrou, tente fazer login. Se esqueceu sua senha, use a opção de recuperação.");
            }
        } else {
            // Re-throw other errors
            throw error;
        }
    }
    
    const firebaseUser = userCredential.user;
    await updateProfile(firebaseUser, { displayName: name });

    // 3. Update the existing user document in Firestore with the new Firebase Auth UID
    const userDocRef = doc(db, 'users', userDoc.id);
    await updateDoc(userDocRef, {
        authId: firebaseUser.uid,
        name: name, // Allow user to set their first/last name on signup
        avatar: `https://placehold.co/40x40/c5e624/111111.png?text=${name.charAt(0)}`
    });

    const updatedUser = { ...userData, id: userDoc.id, authId: firebaseUser.uid, name: name } as User
    setUser(updatedUser);
    return updatedUser;
  }

  const logout = () => {
    return signOut(auth);
  }

  return (
    <AuthContext.Provider value={{ user, firebaseUser, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
