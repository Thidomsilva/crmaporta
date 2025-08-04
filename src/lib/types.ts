export type User = {
  name: string;
  email: string;
  avatar: string;
};

export type Task = {
  id: string;
  title: string;
  status: 'To Do' | 'In Progress' | 'Done';
  priority: 'Low' | 'Medium' | 'High';
  dueDate: Date;
};

export type Lead = {
  id: string;
  name: string;
  company: string;
  value: number;
  avatar: string;
  status: 'New Lead' | 'Contacted' | 'Proposal' | 'Negotiation' | 'Won' | 'Lost';
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  company: string;
  lastContacted: Date;
  status: 'Active' | 'Churned' | 'Inactive';
  avatar: string;
};

export type TimelineEvent = {
  id: string;
  type: 'call' | 'email' | 'meeting' | 'note';
  title: string;
  description: string;
  date: Date;
  user: string;
};
