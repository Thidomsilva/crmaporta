'use client';

import React, { useState, DragEvent } from 'react';
import { DollarSign } from 'lucide-react';
import { leads as initialLeads } from '@/lib/data';
import type { Lead } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import AddLeadDialog from './add-lead-dialog';

const columns: Lead['status'][] = ['Novo Lead', 'Contactado', 'Proposta', 'Negociação', 'Ganhos', 'Perdido'];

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
          <span>{lead.value.toLocaleString('pt-BR')}</span>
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
  onDrop: (status: Lead['status']) => void;
}) => {
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    onDrop(title);
  };

  return (
    <div 
      className="flex-shrink-0 w-80"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <Card className="border-0 bg-transparent">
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
    <div className="flex gap-6 overflow-x-auto pb-4">
      {groupedLeads.map(({ status, leads }) => (
        <KanbanColumn 
          key={status} 
          title={status} 
          leads={leads}
          onDrop={(newStatus) => {
            const leadId = (window as any).draggedLeadId;
            if (leadId) {
                handleDrop(newStatus, leadId);
                (window as any).draggedLeadId = null;
            }
          }}
        />
      ))}
    </div>
  );
}

// A bit of a hack to get around DataTransfer limitations
if (typeof window !== 'undefined') {
    document.addEventListener('dragstart', (e) => {
        if (e.target && (e.target as HTMLElement).closest('[draggable]')) {
            const leadId = (e.target as HTMLElement).closest('[data-lead-id]')?.getAttribute('data-lead-id');
             (window as any).draggedLeadId = (e.target as any).dataset.leadId;
        }
    });

    // We need to set the lead id on the card itself to be able to retrieve it.
    // This is a workaround since dataTransfer.getData is not reliable in all browsers/frameworks.
    const originalDragStart = HTMLDivElement.prototype.ondragstart;
    HTMLDivElement.prototype.ondragstart = function (e) {
        if (this.attributes.getNamedItem('draggable')) {
            const cardElement = this.closest<HTMLElement>('.mb-4.bg-card\\/50');
            const leadId = (window as any).draggedLeadId; 
            if (cardElement && leadId) {
                e.dataTransfer?.setData('leadId', leadId);
            }
        }

        if (originalDragStart) {
            return originalDragStart.apply(this, [e]);
        }
        return true;
    }
}
