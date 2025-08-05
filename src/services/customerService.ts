import { db } from '@/lib/firebase';
import { Customer } from '@/lib/types';
import { collection, getDocs, addDoc, updateDoc, doc, Timestamp, query, orderBy, deleteDoc } from 'firebase/firestore';

const customersCollection = collection(db, 'customers');

export async function getCustomers(): Promise<Customer[]> {
  const q = query(customersCollection, orderBy('lastContacted', 'desc'));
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
