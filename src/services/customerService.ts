
import { db } from '@/lib/firebase';
import { Customer, TimelineEvent, User } from '@/lib/types';
import { collection, getDocs, addDoc, updateDoc, doc, Timestamp, query, orderBy, deleteDoc, getDoc, where } from 'firebase/firestore';

const customersCollection = collection(db, 'customers');

export async function getCustomers(user: User): Promise<Customer[]> {
  let q;
  if (user.role === 'Admin') {
    q = query(customersCollection, orderBy('lastContacted', 'desc'));
  } else {
    q = query(customersCollection, where('ownerId', '==', user.id), orderBy('lastContacted', 'desc'));
  }
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      lastContacted: (data.lastContacted as Timestamp).toDate(),
    } as Customer;
  });
}

export async function getCustomerById(customerId: string): Promise<Customer | null> {
    const customerDocRef = doc(db, 'customers', customerId);
    const docSnap = await getDoc(customerDocRef);

    if (docSnap.exists()) {
        const data = docSnap.data();
        return {
            id: docSnap.id,
            ...data,
            lastContacted: (data.lastContacted as Timestamp).toDate(),
        } as Customer
    } else {
        return null;
    }
}

export async function addCustomer(customerData: Omit<Customer, 'id'>): Promise<Customer> {
    const docRef = await addDoc(customersCollection, {
        ...customerData,
        lastContacted: Timestamp.fromDate(customerData.lastContacted as Date),
    });
    return {
        ...customerData,
        id: docRef.id,
    } as Customer;
}

export async function updateCustomer(customerId: string, updatedData: Partial<Customer>): Promise<void> {
    const customerDoc = doc(db, 'customers', customerId);
    
    const dataToUpdate: { [key: string]: any } = { ...updatedData };
    
    if (updatedData.lastContacted && updatedData.lastContacted instanceof Date) {
        dataToUpdate.lastContacted = Timestamp.fromDate(updatedData.lastContacted);
    }

    await updateDoc(customerDoc, dataToUpdate);
}

export async function deleteCustomer(customerId: string): Promise<void> {
    const customerDoc = doc(db, 'customers', customerId);
    await deleteDoc(customerDoc);
}


// --- Funções de Atividade (Timeline) ---

export async function getActivities(customerId: string): Promise<TimelineEvent[]> {
    const activitiesCollection = collection(db, 'customers', customerId, 'activities');
    const q = query(activitiesCollection, orderBy('date', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => {
        const data = doc.data();
        return {
            id: doc.id,
            ...data,
            date: (data.date as Timestamp).toDate(),
        } as TimelineEvent
    });
}

export async function addActivity(customerId: string, activityData: Omit<TimelineEvent, 'id'>): Promise<TimelineEvent> {
    const activitiesCollection = collection(db, 'customers', customerId, 'activities');
    const docRef = await addDoc(activitiesCollection, {
        ...activityData,
        date: Timestamp.fromDate(activityData.date as Date),
    });
    return {
        ...activityData,
        id: docRef.id,
    } as TimelineEvent;
}
