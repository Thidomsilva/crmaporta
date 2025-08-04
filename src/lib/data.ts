import type { Lead, Task, Customer, TimelineEvent } from './types';

export const leads: Lead[] = [
  { id: 'lead-1', name: 'Alice Johnson', company: 'Innovate Inc.', value: 5000, avatar: '/avatars/01.png', status: 'New Lead' },
  { id: 'lead-2', name: 'Bob Williams', company: 'Tech Solutions', value: 7500, avatar: '/avatars/02.png', status: 'New Lead' },
  { id: 'lead-3', name: 'Charlie Brown', company: 'Creative LLC', value: 3000, avatar: '/avatars/03.png', status: 'Contacted' },
  { id: 'lead-4', name: 'Diana Miller', company: 'Data Systems', value: 12000, avatar: '/avatars/04.png', status: 'Proposal' },
  { id: 'lead-5', name: 'Ethan Davis', company: 'Synergy Corp', value: 8200, avatar: '/avatars/05.png', status: 'Proposal' },
  { id: 'lead-6', name: 'Fiona Garcia', company: 'Global Net', value: 6000, avatar: '/avatars/01.png', status: 'Negotiation' },
  { id: 'lead-7', name: 'George Rodriguez', company: 'Apex Industries', value: 25000, avatar: '/avatars/02.png', status: 'Won' },
  { id: 'lead-8', name: 'Hannah Wilson', company: 'Momentum Co.', value: 4500, avatar: '/avatars/03.png', status: 'Lost' },
];

export const tasks: Task[] = [
  { id: 'task-1', title: 'Follow up with Innovate Inc.', status: 'To Do', priority: 'High', dueDate: new Date(new Date().setDate(new Date().getDate() + 1)) },
  { id: 'task-2', title: 'Prepare proposal for Tech Solutions', status: 'In Progress', priority: 'High', dueDate: new Date(new Date().setDate(new Date().getDate() + 3)) },
  { id: 'task-3', title: 'Schedule meeting with Creative LLC', status: 'To Do', priority: 'Medium', dueDate: new Date(new Date().setDate(new Date().getDate() + 5)) },
  { id: 'task-4', title: 'Send invoice to Apex Industries', status: 'Done', priority: 'Low', dueDate: new Date(new Date().setDate(new Date().getDate() - 2)) },
  { id: 'task-5', title: 'Research new leads in the finance sector', status: 'In Progress', priority: 'Medium', dueDate: new Date(new Date().setDate(new Date().getDate() + 7)) },
  { id: 'task-6', title: 'Update CRM with notes from Data Systems call', status: 'To Do', priority: 'Low', dueDate: new Date() },
  { id: 'task-7', title: 'Finalize contract for Global Net', status: 'In Progress', priority: 'High', dueDate: new Date(new Date().setDate(new Date().getDate() + 2)) },
  { id: 'task-8', title: 'Onboarding call with Apex Industries', status: 'To Do', priority: 'High', dueDate: new Date(new Date().setDate(new Date().getDate() + 10)) },
];

export const customers: Customer[] = [
  { id: 'cust-1', name: 'George Rodriguez', email: 'george@apex.com', company: 'Apex Industries', lastContacted: new Date(new Date().setDate(new Date().getDate() - 5)), status: 'Active', avatar: '/avatars/02.png' },
  { id: 'cust-2', name: 'Samantha Lee', email: 'samantha@quantum.io', company: 'Quantum Dynamics', lastContacted: new Date(new Date().setDate(new Date().getDate() - 12)), status: 'Active', avatar: '/avatars/04.png' },
  { id: 'cust-3', name: 'Hannah Wilson', email: 'hannah@momentum.co', company: 'Momentum Co.', lastContacted: new Date(new Date().setDate(new Date().getDate() - 30)), status: 'Churned', avatar: '/avatars/03.png' },
  { id: 'cust-4', name: 'David Chen', email: 'david@summit.com', company: 'Summit Solutions', lastContacted: new Date(new Date().setDate(new Date().getDate() - 65)), status: 'Inactive', avatar: '/avatars/05.png' },
];

export const timelineEvents: TimelineEvent[] = [
  { id: 'event-1', type: 'meeting', title: 'Initial Discovery Meeting', description: 'Discussed project requirements and potential scope.', date: new Date(new Date().setDate(new Date().getDate() - 30)), user: 'You' },
  { id: 'event-2', type: 'email', title: 'Sent Proposal V1', description: 'Emailed the initial proposal for their review.', date: new Date(new Date().setDate(new Date().getDate() - 25)), user: 'You' },
  { id: 'event-3', type: 'call', title: 'Follow-up Call', description: 'Quick call to discuss feedback on the proposal. They requested a few changes.', date: new Date(new Date().setDate(new Date().getDate() - 20)), user: 'You' },
  { id: 'event-4', type: 'email', title: 'Sent Revised Proposal V2', description: 'Emailed the updated proposal with the requested adjustments.', date: new Date(new Date().setDate(new Date().getDate() - 18)), user: 'You' },
  { id: 'event-5', type: 'meeting', title: 'Contract Negotiation', description: 'Met with their legal team to finalize the contract details. All agreed.', date: new Date(new Date().setDate(new Date().getDate() - 10)), user: 'You' },
  { id: 'event-6', type: 'note', title: 'Deal Won', description: 'Contract signed. Project kickoff scheduled for next month.', date: new Date(new Date().setDate(new Date().getDate() - 5)), user: 'You' },
];

export const funnelData = [
    { name: 'New Lead', value: 100, fill: 'hsl(var(--chart-5))' },
    { name: 'Contacted', value: 78, fill: 'hsl(var(--chart-4))' },
    { name: 'Proposal', value: 52, fill: 'hsl(var(--chart-3))' },
    { name: 'Negotiation', value: 34, fill: 'hsl(var(--chart-2))' },
    { name: 'Won', value: 21, fill: 'hsl(var(--chart-1))' },
];
