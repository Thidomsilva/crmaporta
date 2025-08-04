
'use client';

import MainLayout from '@/components/main-layout';
import KanbanBoard from '@/components/dashboard/kanban-board';
import AddLeadDialog from '@/components/dashboard/add-lead-dialog';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { leads as initialLeads } from '@/lib/data';
import { Lead } from '@/lib/types';
import React from 'react';

export default function DashboardPage() {
  const [leads, setLeads] = React.useState<Lead[]>(initialLeads);

  const handleAddLead = (leadData: Omit<Lead, 'id' | 'openingDate' | 'comments' | 'avatar' | 'value'>) => {
    const newLead: Lead = {
      ...leadData,
      id: `lead-${new Date().getTime()}`,
      openingDate: new Date(),
      comments: [],
      avatar: `https://placehold.co/40x40/fec524/111111.png?text=${leadData.name.charAt(0)}`
    };
    setLeads((prevLeads) => [...prevLeads, newLead]);
  };
  
  const handleUpdateLead = (leadId: string, updatedLead: Partial<Lead>) => {
    setLeads(currentLeads =>
        currentLeads.map(lead =>
            lead.id === leadId ? { ...lead, ...updatedLead } : lead
        )
    );
  };

  const handleDrop = (newStatus: Lead['status'], leadId: string) => {
    setLeads(currentLeads =>
      currentLeads.map(lead =>
        lead.id === leadId ? { ...lead, status: newStatus } : lead
      )
    );
  };


  return (
    <MainLayout>
      <div className="flex flex-col h-[calc(100vh-4rem)]">
        <div className="flex items-center justify-between space-y-2 p-4 sm:p-8 border-b">
          <h1 className="text-3xl font-bold tracking-tight">Oportunidades</h1>
          <AddLeadDialog status="Novo Lead" onAddLead={handleAddLead}>
            <Button size="sm" className="h-8 gap-1">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Nova Oportunidade
              </span>
            </Button>
          </AddLeadDialog>
        </div>
        <div className="flex-1 overflow-auto p-4 sm:p-8">
          <KanbanBoard 
            leads={leads}
            onDrop={handleDrop}
            onUpdateLead={handleUpdateLead}
            onAddLead={handleAddLead}
          />
        </div>
      </div>
    </MainLayout>
  );
}
