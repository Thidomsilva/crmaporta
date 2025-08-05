
import { db } from '@/lib/firebase';
import { Task, User } from '@/lib/types';
import { collection, getDocs, addDoc, updateDoc, doc, Timestamp, query, orderBy, deleteDoc, where } from 'firebase/firestore';

const tasksCollection = collection(db, 'tasks');

export async function getTasks(user: User): Promise<Task[]> {
  let q;
  if (user.role === 'Admin') {
    q = query(tasksCollection, orderBy('dueDate', 'asc'));
  } else {
    q = query(tasksCollection, where('ownerId', '==', user.id), orderBy('dueDate', 'asc'));
  }
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      dueDate: (data.dueDate as Timestamp).toDate(),
    } as Task;
  });
}

export async function addTask(taskData: Omit<Task, 'id'>): Promise<Task> {
    const docRef = await addDoc(tasksCollection, {
        ...taskData,
        dueDate: Timestamp.fromDate(taskData.dueDate as Date),
    });
    return {
        ...taskData,
        id: docRef.id,
    } as Task;
}

export async function updateTask(taskId: string, updatedData: Partial<Task>): Promise<void> {
    const taskDoc = doc(db, 'tasks', taskId);
    
    const dataToUpdate: { [key: string]: any } = { ...updatedData };
    
    if (updatedData.dueDate && updatedData.dueDate instanceof Date) {
        dataToUpdate.dueDate = Timestamp.fromDate(updatedData.dueDate);
    }

    await updateDoc(taskDoc, dataToUpdate);
}

export async function deleteTask(taskId: string): Promise<void> {
    const taskDoc = doc(db, 'tasks', taskId);
    await deleteDoc(taskDoc);
}
