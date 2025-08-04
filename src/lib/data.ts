import type { Lead, Task, Customer, TimelineEvent } from './types';

export const leads: Lead[] = [
  { id: 'lead-1', name: 'Alice Johnson', company: 'Innovate Inc.', avatar: `https://placehold.co/40x40/fec524/111111.png?text=A`, status: 'Novo Lead', openingDate: new Date(2024, 6, 1), comments: [{ text: 'Primeiro contato realizado. Mostraram interesse na plataforma de análise.', date: new Date(2024, 6, 1, 10, 30) }] },
  { id: 'lead-2', name: 'Bob Williams', company: 'Tech Solutions', avatar: `https://placehold.co/40x40/fec524/111111.png?text=B`, status: 'Novo Lead', openingDate: new Date(2024, 6, 2), comments: [] },
  { id: 'lead-9', name: 'Ivy Green', company: 'Client Referrals', avatar: `https://placehold.co/40x40/fec524/111111.png?text=I`, status: 'Indicação de Cliente', openingDate: new Date(2024, 6, 3), comments: [{ text: 'Indicado por "Apex Industries". Prioridade alta.', date: new Date(2024, 6, 3, 14, 0) }] },
  { id: 'lead-3', name: 'Charlie Brown', company: 'Creative LLC', avatar: `https://placehold.co/40x40/fec524/111111.png?text=C`, status: 'Reunião Agendada', openingDate: new Date(2024, 5, 15), comments: [{ text: 'Reunião de demonstração agendada para 15/07.', date: new Date(2024, 5, 15, 11, 0) }] },
  { id: 'lead-4', name: 'Diana Miller', company: 'Data Systems', avatar: `https://placehold.co/40x40/fec524/111111.png?text=D`, status: 'Conta Aberta', openingDate: new Date(2024, 5, 10), comments: [{text: 'Proposta enviada. Aguardando feedback da equipe técnica.', date: new Date(2024, 5, 10, 16, 45)}] },
  { id: 'lead-5', name: 'Ethan Davis', company: 'Synergy Corp', avatar: `https://placehold.co/40x40/fec524/111111.png?text=E`, status: 'Conta Aberta', openingDate: new Date(2024, 5, 5), comments: [{text: 'Equipe de sinergia interessada no produto.', date: new Date(2024, 5, 5, 9, 20)}] },
  { id: 'lead-6', name: 'Fiona Garcia', company: 'Global Net', value: 6000, avatar: `https://placehold.co/40x40/fec524/111111.png?text=F`, status: 'Aporte Realizado', openingDate: new Date(2024, 4, 20), comments: [{text: 'Negociação concluída. Contrato assinado.', date: new Date(2024, 4, 20, 18, 0)}] },
  { id: 'lead-7', name: 'George Rodriguez', company: 'Apex Industries', avatar: `https://placehold.co/40x40/fec524/111111.png?text=G`, status: 'Declinou/Contato Futuro', openingDate: new Date(2024, 4, 1), comments: [{text: 'Optaram por uma solução interna. Tentar contato novamente em 6 meses.', date: new Date(2024, 4, 1, 12, 10)}] },
  { id: 'lead-8', name: 'Hannah Wilson', company: 'Momentum Co.', avatar: `https://placehold.co/40x40/fec524/111111.png?text=H`, status: 'Perdido', openingDate: new Date(2024, 3, 25), comments: [{text: 'Escolheram um concorrente por causa do preço.', date: new Date()}] },
];

export const tasks: Task[] = [
  { id: 'task-1', title: 'Follow up com Innovate Inc.', status: 'A Fazer', priority: 'Alta', dueDate: new Date(new Date().setDate(new Date().getDate() + 1)) },
  { id: 'task-2', title: 'Preparar proposta para Tech Solutions', status: 'Em Progresso', priority: 'Alta', dueDate: new Date(new Date().setDate(new Date().getDate() + 3)) },
  { id: 'task-3', title: 'Agendar reunião com Creative LLC', status: 'A Fazer', priority: 'Média', dueDate: new Date(new Date().setDate(new Date().getDate() + 5)) },
  { id: 'task-4', title: 'Enviar fatura para Apex Industries', status: 'Concluído', priority: 'Baixa', dueDate: new Date(new Date().setDate(new Date().getDate() - 2)) },
  { id: 'task-5', title: 'Pesquisar novos leads no setor financeiro', status: 'Em Progresso', priority: 'Média', dueDate: new Date(new Date().setDate(new Date().getDate() + 7)) },
  { id: 'task-6', title: 'Atualizar CRM com notas da chamada da Data Systems', status: 'A Fazer', priority: 'Baixa', dueDate: new Date() },
  { id: 'task-7', title: 'Finalizar contrato para Global Net', status: 'Em Progresso', priority: 'Alta', dueDate: new Date(new Date().setDate(new Date().getDate() + 2)) },
  { id: 'task-8', title: 'Chamada de onboarding com a Apex Industries', status: 'A Fazer', priority: 'Alta', dueDate: new Date(new Date().setDate(new Date().getDate() + 10)) },
];

export const customers: Customer[] = [
  { id: 'cust-1', name: 'George Rodriguez', email: 'george@apex.com', company: 'Apex Industries', lastContacted: new Date(new Date().setDate(new Date().getDate() - 5)), status: 'Ativo', avatar: '/avatars/02.png', phone: '123-456-7890' },
  { id: 'cust-2', name: 'Samantha Lee', email: 'samantha@quantum.io', company: 'Quantum Dynamics', lastContacted: new Date(new Date().setDate(new Date().getDate() - 12)), status: 'Ativo', avatar: '/avatars/04.png', phone: '123-456-7891' },
  { id: 'cust-3', name: 'Hannah Wilson', email: 'hannah@momentum.co', company: 'Momentum Co.', lastContacted: new Date(new Date().setDate(new Date().getDate() - 30)), status: 'Cancelado', avatar: '/avatars/03.png', phone: '123-456-7892' },
  { id: 'cust-4', name: 'David Chen', email: 'david@summit.com', company: 'Summit Solutions', lastContacted: new Date(new Date().setDate(new Date().getDate() - 65)), status: 'Inativo', avatar: '/avatars/05.png', phone: '123-456-7893' },
];

export const timelineEvents: TimelineEvent[] = [
  { id: 'event-1', type: 'reuniao', title: 'Reunião Inicial de Descoberta', description: 'Discutimos os requisitos do projeto e o escopo potencial.', date: new Date(new Date().setDate(new Date().getDate() - 30)), user: 'Você' },
  { id: 'event-2', type: 'email', title: 'Proposta V1 Enviada', description: 'Enviado por e-mail a proposta inicial para análise.', date: new Date(new Date().setDate(new Date().getDate() - 25)), user: 'Você' },
  { id: 'event-3', type: 'chamada', title: 'Chamada de Acompanhamento', description: 'Chamada rápida para discutir o feedback sobre a proposta. Solicitaram algumas alterações.', date: new Date(new Date().setDate(new Date().getDate() - 20)), user: 'Você' },
  { id: 'event-4', type: 'email', title: 'Proposta Revisada V2 Enviada', description: 'Enviado por e-mail a proposta atualizada com os ajustes solicitados.', date: new Date(new Date().setDate(new Date().getDate() - 18)), user: 'Você' },
  { id: 'event-5', type: 'reuniao', title: 'Negociação de Contrato', description: 'Reunião com a equipe jurídica para finalizar os detalhes do contrato. Todos de acordo.', date: new Date(new Date().setDate(new Date().getDate() - 10)), user: 'Você' },
  { id: 'event-6', type: 'nota', title: 'Negócio Ganhos', description: 'Contrato assinado. Início do projeto agendado para o próximo mês.', date: new Date(new Date().setDate(new Date().getDate() - 5)), user: 'Você' },
];

export const funnelData = [
    { name: 'Novo Lead', value: 250, fill: 'hsl(var(--chart-5))' },
    { name: 'Indicação de Cliente', value: 210, fill: 'hsl(var(--chart-5))' },
    { name: 'Reunião Agendada', value: 180, fill: 'hsl(var(--chart-4))' },
    { name: 'Conta Aberta', value: 120, fill: 'hsl(var(--chart-3))' },
    { name: 'Aporte Realizado', value: 60, fill: 'hsl(var(--chart-2))' },
    { name: 'Declinou/Contato Futuro', value: 25, fill: 'hsl(var(--chart-1))' },
];
