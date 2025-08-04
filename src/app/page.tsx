import MainLayout from '@/components/main-layout';
import KanbanBoard from '@/components/dashboard/kanban-board';

export default function DashboardPage() {
  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 sm:p-8">
        <div className="flex items-center justify-between space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Painel de Leads</h1>
        </div>
        <KanbanBoard />
      </div>
    </MainLayout>
  );
}
