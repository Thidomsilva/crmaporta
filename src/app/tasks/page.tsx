import { File, PlusCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { tasks } from '@/lib/data';
import MainLayout from '@/components/main-layout';
import { format, formatDistanceToNow } from 'date-fns';

const priorityColors = {
  Alta: 'bg-red-500/20 text-red-400 border-red-500/30',
  Média: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Baixa: 'bg-green-500/20 text-green-400 border-green-500/30',
};

const statusColors = {
  'A Fazer': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'Em Progresso': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  Concluído: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

export default function TasksPage() {
  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 sm:p-8">
        <main className="grid flex-1 items-start gap-4 sm:py-0 md:gap-8">
          <Tabs defaultValue="all">
            <div className="flex items-center">
              <TabsList>
                <TabsTrigger value="all">Todas</TabsTrigger>
                <TabsTrigger value="to-do">A Fazer</TabsTrigger>
                <TabsTrigger value="in-progress">Em Progresso</TabsTrigger>
                <TabsTrigger value="done">Concluídas</TabsTrigger>
              </TabsList>
              <div className="ml-auto flex items-center gap-2">
                <Button size="sm" variant="outline" className="h-8 gap-1">
                  <File className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Exportar</span>
                </Button>
                <Button size="sm" className="h-8 gap-1">
                  <PlusCircle className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Adicionar Tarefa</span>
                </Button>
              </div>
            </div>
            <TabsContent value="all">
              <Card>
                <CardHeader>
                  <CardTitle>Tarefas</CardTitle>
                  <CardDescription>Gerencie suas tarefas e mantenha-se em dia com seu trabalho.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Tarefa</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Prioridade</TableHead>
                        <TableHead>Data de Vencimento</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tasks.map((task) => (
                        <TableRow key={task.id}>
                          <TableCell className="font-medium">{task.title}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className={statusColors[task.status]}>{task.status}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className={priorityColors[task.priority]}>{task.priority}</Badge>
                          </TableCell>
                          <TableCell>{formatDistanceToNow(task.dueDate, { addSuffix: true })}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </MainLayout>
  );
}
