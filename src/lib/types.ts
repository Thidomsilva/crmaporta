
import { Timestamp } from "firebase/firestore";

export type User = {
  id: string;
  authId?: string; // Firebase Auth UID
  name: string;
  email: string;
  avatar: string;
  role: 'Admin' | 'Member';
};

export type Task = {
  id: string;
  title: string;
  status: 'A Fazer' | 'Em Progresso' | 'Concluído';
  priority: 'Baixa' | 'Média' | 'Alta';
  dueDate: Date | Timestamp;
  ownerId: string;
};

export type Comment = {
    text: string;
    date: Date | Timestamp;
}

export type Lead = {
  id: string;
  name: string;
  company: string;
  value?: number;
  avatar: string;
  status: 'Novo Lead' | 'Indicação de Cliente' | 'Reunião Agendada' | 'Conta Aberta' | 'Aporte Realizado' | 'Declinou/Contato Futuro' | 'Perdido';
  openingDate: Date | Timestamp;
  comments: Comment[];
  ownerId: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  company: string;
  lastContacted: Date | Timestamp;
  status: 'Ativo' | 'Cancelado' | 'Inativo';
  avatar: string;
  phone: string;
  ownerId: string;
};

export type TimelineEvent = {
  id: string;
  type: 'chamada' | 'email' | 'reuniao' | 'nota';
  title: string;
  description: string;
  date: Date;
  user: string;
};
