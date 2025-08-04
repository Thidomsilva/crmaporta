'use client';

import React, { useState, DragEvent } from 'react';
import { DollarSign } from 'lucide-react';
import { leads as initialLeads } from '@/lib/data';
import type { Lead } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import AddLeadDialog from './add-lead-dialog';
import { Badge } from '../ui/badge';

const columns: Lead['status'][] = ['Novo Lead', 'Indicação de Cliente', 'Reunião Agendada', 'Conta Aberta', 'Aporte Realizado', 'Declinou/Contato Futuro', 'Perdido'];

const KanbanCard = ({ lead }: { lead: Lead }) => {
  const handleDragStart = (e: DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('leadId', lead.id);
  };

  return (
    <Card 
      draggable 
      onDragStart={handleDragStart} 
      className="mb-4 bg-card/50 hover:bg-card/90 cursor-grab active:cursor-grabbing"
    >
      <CardHeader className="p-4">
        <div className="flex items-center space-x-3">
          <Avatar className="h-9 w-9">
            <AvatarImage src={`https://placehold.co/40x40/fec524/111111.png?text=${lead.name.charAt(0)}`} alt={lead.name} />
            <AvatarFallback>{lead.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <CardTitle className="text-base font-medium">{lead.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{lead.company}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="flex items-center text-sm text-primary">
          <DollarSign className="mr-1 h-4 w-4" />
          <span>{lead.value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
      </CardContent>
    </Card>
  );
};

const KanbanColumn = ({ 
  title, 
  leads, 
  onDrop 
}: { 
  title: Lead['status']; 
  leads: Lead[];
  onDrop: (status: Lead['status'], leadId: string) => void;
}) => {
  const [isOver, setIsOver] = useState(false);
  
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(true);
  };

  const handleDragLeave = () => {
    setIsOver(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(false);
    const leadId = e.dataTransfer.getData('leadId');
    if(leadId) {
      onDrop(title, leadId);
    }
  };

  return (
    <div 
      className={`flex-shrink-0 w-80 rounded-lg transition-colors duration-200 ${isOver ? 'bg-muted/60' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <Card className="border-0 bg-transparent shadow-none">
        <CardHeader className="p-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CardTitle className="text-base font-semibold">{title}</CardTitle>
              <Badge variant="secondary" className="rounded-full">{leads.length}</Badge>
            </div>
            <AddLeadDialog status={title} />
          </div>
        </CardHeader>
        <CardContent className="p-2 min-h-[200px]">
          {leads.map((lead) => (
            <KanbanCard key={lead.id} lead={lead} />
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default function KanbanBoard() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);

  const handleDrop = (newStatus: Lead['status'], leadId: string) => {
    setLeads(currentLeads =>
      currentLeads.map(lead =>
        lead.id === leadId ? { ...lead, status: newStatus } : lead
      )
    );
  };

  const groupedLeads = columns.map(status => ({
    status,
    leads: leads.filter(lead => lead.status === status),
  }));

  return (
    <div className="flex gap-6 overflow-x-auto pb-4 -mx-4 px-4">
      {groupedLeads.map(({ status, leads }) => (
        <KanbanColumn 
          key={status} 
          title={status} 
          leads={leads}
          onDrop={handleDrop}
        />
      ))}
    </div>
  );
}
