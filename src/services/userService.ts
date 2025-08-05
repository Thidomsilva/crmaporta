import { db, auth } from '@/lib/firebase';
import { User } from '@/lib/types';
import { collection, getDocs, addDoc, updateDoc, doc, deleteDoc, query, where, getDocs as getDocsFromQuery } from 'firebase/firestore';
import { createUserWithEmailAndPassword } from 'firebase/auth';

const usersCollection = collection(db, 'users');

// This function is for seeding and should ideally be run in a secure environment
const seedAdminUser = async () => {
    const q = query(usersCollection, where("email", "==", 'thiago@sagacy.com.br'));
    const snapshot = await getDocsFromQuery(q);

    if (snapshot.empty) {
        await addDoc(usersCollection, {
            name: 'Thiago Sagacy',
            email: 'thiago@sagacy.com.br',
            role: 'Admin',
            avatar: 'https://placehold.co/40x40/c5e624/111111.png?text=T'
            // No authId here, it will be added on first signup
        });
        console.log('Admin user data seeded in Firestore.');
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

// Called by an admin to pre-register a user
export async function addUser(userData: Omit<User, 'id' | 'avatar' | 'authId'>): Promise<User> {
    const docRef = await addDoc(usersCollection, {
        ...userData,
        avatar: `https://placehold.co/40x40/c5e624/111111.png?text=${userData.name.charAt(0)}`
    });
    return {
        ...userData,
        id: docRef.id,
        avatar: `https://placehold.co/40x40/c5e624/111111.png?text=${userData.name.charAt(0)}`
    } as User;
}

export async function updateUser(userId: string, updatedData: Partial<User>): Promise<void> {
    const userDoc = doc(db, 'users', userId);
    await updateDoc(userDoc, updatedData);
}

export async function deleteUser(userId: string): Promise<void> {
    // Note: This deletes the Firestore record, but not the Firebase Auth user.
    // A complete solution would require a Cloud Function to handle Auth user deletion.
    const userDoc = doc(db, 'users', userId);
    await deleteDoc(userDoc);
}
