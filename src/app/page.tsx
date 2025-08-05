
'use client';

import MainLayout from '@/components/main-layout';
import KanbanBoard from '@/components/dashboard/kanban-board';
import AddLeadDialog from '@/components/dashboard/add-lead-dialog';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Lead } from '@/lib/types';
import React, { useEffect } from 'react';
import { addLead, getLeads, updateLead, deleteLead } from '@/services/leadService';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/context/auth-context';

export default function DashboardPage() {
  const [leads, setLeads] = React.useState<Lead[]>([]);
  const { toast } = useToast();
  const { user } = useAuth();


  useEffect(() => {
    if (!user) return;
    const fetchLeads = async () => {
      try {
        const leadsFromDb = await getLeads(user);
        setLeads(leadsFromDb);
      } catch (error) {
        console.error("Error fetching leads: ", error);
        toast({
          title: "Erro ao carregar oportunidades",
          description: "Não foi possível buscar os dados do banco de dados.",
          variant: "destructive"
        })
      }
    };
    fetchLeads();
  }, [toast, user]);

  const handleAddLead = async (leadData: Omit<Lead, 'id' | 'openingDate' | 'comments' | 'avatar' | 'ownerId'>) => {
    if (!user) return;

    const newLead: Omit<Lead, 'id'> = {
      ...leadData,
      openingDate: new Date(),
      comments: [],
      avatar: `https://placehold.co/40x40/fec524/111111.png?text=${leadData.name.charAt(0)}`,
      ownerId: user.id
    };
    try {
      const addedLead = await addLead(newLead);
      setLeads((prevLeads) => [...prevLeads, addedLead]);
    } catch (error) {
       console.error("Error adding lead: ", error);
        toast({
          title: "Erro ao adicionar oportunidade",
          description: "Não foi possível salvar os dados no banco de dados.",
          variant: "destructive"
        })
    }
  };
  
  const handleUpdateLead = async (leadId: string, updatedLead: Partial<Lead>) => {
    try {
      await updateLead(leadId, updatedLead);
       setLeads(currentLeads =>
        currentLeads.map(lead =>
            lead.id === leadId ? { ...lead, ...updatedLead } : lead
        )
      );
    } catch(error) {
        console.error("Error updating lead: ", error);
        toast({
          title: "Erro ao atualizar oportunidade",
          description: "Não foi possível atualizar os dados no banco de dados.",
          variant: "destructive"
        })
    }
  };
  
  const handleDeleteLead = async (leadId: string) => {
    try {
        await deleteLead(leadId);
        setLeads(currentLeads => currentLeads.filter(lead => lead.id !== leadId));
        toast({
            title: "Oportunidade excluída",
            description: "A oportunidade foi removida com sucesso.",
        });
    } catch (error) {
        console.error("Error deleting lead: ", error);
        toast({
            title: "Erro ao excluir oportunidade",
            description: "Não foi possível remover a oportunidade do banco de dados.",
            variant: "destructive",
        });
    }
  };


  const handleDrop = async (newStatus: Lead['status'], leadId: string, value?: number) => {
    const updateData: Partial<Lead> = { status: newStatus };
    if (value) {
      updateData.value = value;
    }
    await handleUpdateLead(leadId, updateData);
  };


  return (
    <MainLayout>
      <div className="flex flex-col h-[calc(100vh-4rem)]">
        <div className="flex items-center justify-between space-y-2 p-4 sm:p-8 border-b">
          <h1 className="text-3xl font-bold tracking-tight">Oportunidades</h1>
          <AddLeadDialog onAddLead={handleAddLead}>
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
            onDeleteLead={handleDeleteLead}
          />
        </div>
      </div>
    </MainLayout>
  );
}
