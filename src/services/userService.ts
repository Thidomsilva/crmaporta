import { db } from '@/lib/firebase';
import { User } from '@/lib/types';
import { collection, getDocs, addDoc, updateDoc, doc, deleteDoc, query } from 'firebase/firestore';

const usersCollection = collection(db, 'users');

// Seed initial admin user if not exists
const seedAdminUser = async () => {
    const q = query(collection(db, "users"));
    const snapshot = await getDocs(q);
    const users = snapshot.docs.map(doc => doc.data());
    const adminExists = users.some(user => user.email === 'thiago@sagacy.com.br');

    if (!adminExists) {
        await addDoc(usersCollection, {
            name: 'Thiago Sagacy',
            email: 'thiago@sagacy.com.br',
            role: 'Admin',
            avatar: 'https://placehold.co/40x40/c5e624/111111.png?text=T'
        });
        console.log('Admin user seeded.');
    }
};

seedAdminUser();


export async function getUsers(): Promise<User[]> {
  const snapshot = await getDocs(usersCollection);
  return snapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
    } as User;
  });
}

export async function addUser(userData: Omit<User, 'id'>): Promise<User> {
    const docRef = await addDoc(usersCollection, userData);
    return {
        ...userData,
        id: docRef.id,
    } as User;
}

export async function updateUser(userId: string, updatedData: Partial<User>): Promise<void> {
    const userDoc = doc(db, 'users', userId);
    await updateDoc(userDoc, updatedData);
}

export async function deleteUser(userId: string): Promise<void> {
    const userDoc = doc(db, 'users', userId);
    await deleteDoc(userDoc);
}
