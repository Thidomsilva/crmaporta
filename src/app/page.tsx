import MainLayout from '@/components/main-layout';
import KanbanBoard from '@/components/dashboard/kanban-board';
import AddLeadDialog from '@/components/dashboard/add-lead-dialog';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function DashboardPage() {
  return (
    <MainLayout>
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between space-y-2 p-4 sm:p-8 border-b">
          <h1 className="text-3xl font-bold tracking-tight">Oportunidades</h1>
          <AddLeadDialog status="Novo Lead">
            <Button size="sm" className="h-8 gap-1">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Nova Oportunidade
              </span>
            </Button>
          </AddLeadDialog>
        </div>
        <div className="flex-1 overflow-auto p-4 sm:p-8">
          <KanbanBoard />
        </div>
      </div>
    </MainLayout>
  );
}
