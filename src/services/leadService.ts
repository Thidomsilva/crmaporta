
import { db } from '@/lib/firebase';
import { Lead, User } from '@/lib/types';
import { collection, getDocs, addDoc, updateDoc, doc, Timestamp, query, orderBy, deleteDoc, where } from 'firebase/firestore';

const leadsCollection = collection(db, 'leads');

export async function getLeads(user: User): Promise<Lead[]> {
  let q;
  if (user.role === 'Admin') {
    q = query(leadsCollection, orderBy('openingDate', 'desc'));
  } else {
    q = query(leadsCollection, where('ownerId', '==', user.id), orderBy('openingDate', 'desc'));
  }
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      openingDate: (data.openingDate as Timestamp).toDate(),
      comments: data.comments.map((comment: any) => ({
        ...comment,
        date: (comment.date as Timestamp).toDate(),
      })),
    } as Lead;
  });
}

export async function addLead(leadData: Omit<Lead, 'id'>): Promise<Lead> {
    const docRef = await addDoc(leadsCollection, {
        ...leadData,
        openingDate: Timestamp.fromDate(leadData.openingDate as Date),
        comments: leadData.comments.map(c => ({...c, date: Timestamp.fromDate(c.date as Date)}))
    });
    const newLeadData = {
        ...leadData,
        id: docRef.id,
    }
    return newLeadData as Lead;
}

export async function updateLead(leadId: string, updatedData: Partial<Lead>): Promise<void> {
    const leadDoc = doc(db, 'leads', leadId);
    
    const dataToUpdate: { [key: string]: any } = { ...updatedData };
    
    if (updatedData.openingDate && updatedData.openingDate instanceof Date) {
        dataToUpdate.openingDate = Timestamp.fromDate(updatedData.openingDate);
    }

    if (updatedData.comments) {
        dataToUpdate.comments = updatedData.comments.map(c => {
            if (c.date instanceof Date) {
                return {...c, date: Timestamp.fromDate(c.date)};
            }
            return c;
        });
    }

    await updateDoc(leadDoc, dataToUpdate);
}

export async function deleteLead(leadId: string): Promise<void> {
    const leadDoc = doc(db, 'leads', leadId);
    await deleteDoc(leadDoc);
}
