
'use client';

import { File, MoreHorizontal, Pencil, PlusCircle, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MainLayout from '@/components/main-layout';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import AddTaskDialog from '@/components/tasks/add-task-dialog';
import React, { useEffect, useState } from 'react';
import { Task } from '@/lib/types';
import { addTask, getTasks, updateTask, deleteTask } from '@/services/taskService';
import { useToast } from '@/hooks/use-toast';
import { Timestamp } from 'firebase/firestore';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, AlertDialogFooter } from '@/components/ui/alert-dialog';
import { useAuth } from '@/context/auth-context';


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

const toDate = (date: Date | Timestamp): Date => {
    return date instanceof Timestamp ? date.toDate() : date;
}

const TaskTable = ({ tasks, onEdit, onDelete }: { tasks: Task[], onEdit: (task: Task) => void, onDelete: (taskId: string) => void }) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Tarefa</TableHead>
        <TableHead>Status</TableHead>
        <TableHead>Prioridade</TableHead>
        <TableHead>Data de Vencimento</TableHead>
        <TableHead className='text-right'>Ações</TableHead>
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
          <TableCell>{formatDistanceToNow(toDate(task.dueDate), { addSuffix: true, locale: ptBR })}</TableCell>
          <TableCell className='text-right'>
            <AlertDialog>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onEdit(task)}>
                            <Pencil className="mr-2 h-4 w-4" />
                            Editar
                        </DropdownMenuItem>
                         <AlertDialogTrigger asChild>
                            <DropdownMenuItem className='text-red-500 focus:text-red-500'>
                                <Trash2 className="mr-2 h-4 w-4" />
                                Excluir
                            </DropdownMenuItem>
                        </AlertDialogTrigger>
                    </DropdownMenuContent>
                </DropdownMenu>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Esta ação não pode ser desfeita. Isso excluirá permanentemente a tarefa.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction onClick={() => onDelete(task.id)} className='bg-destructive hover:bg-destructive/90'>
                            Continuar
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);


export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const { toast } = useToast();
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    const fetchTasks = async () => {
      try {
        const tasksFromDb = await getTasks(user);
        setTasks(tasksFromDb);
      } catch (error) {
        console.error("Error fetching tasks: ", error);
        toast({
          title: "Erro ao carregar tarefas",
          description: "Não foi possível buscar os dados do banco de dados.",
          variant: "destructive"
        })
      }
    };
    fetchTasks();
  }, [toast, user]);
  
  const handleAddTask = async (taskData: Omit<Task, 'id' | 'ownerId'>) => {
    if (!user) return;
    try {
      const taskWithOwner = { ...taskData, ownerId: user.id };
      const addedTask = await addTask(taskWithOwner);
      setTasks((prevTasks) => [...prevTasks, addedTask]);
       toast({
        title: "Tarefa adicionada",
        description: "A nova tarefa foi adicionada com sucesso.",
      });
      setIsDialogOpen(false);
    } catch (error) {
       console.error("Error adding task: ", error);
        toast({
          title: "Erro ao adicionar tarefa",
          description: "Não foi possível salvar os dados no banco de dados.",
          variant: "destructive"
        })
    }
  };
  
  const handleUpdateTask = async (taskId: string, taskData: Omit<Task, 'id' | 'ownerId'>) => {
    if (!user) return;
    try {
        const taskWithOwner = { ...taskData, ownerId: user.id };
        await updateTask(taskId, taskWithOwner);
        setTasks(tasks.map(t => t.id === taskId ? { id: taskId, ...taskWithOwner } : t));
        toast({
            title: "Tarefa atualizada",
            description: "A tarefa foi atualizada com sucesso.",
        });
        setEditingTask(undefined);
        setIsDialogOpen(false);
    } catch (error) {
        console.error("Error updating task:", error);
        toast({
            title: "Erro ao atualizar tarefa",
            description: "Não foi possível salvar as alterações.",
            variant: "destructive",
        });
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
        await deleteTask(taskId);
        setTasks(tasks.filter(t => t.id !== taskId));
        toast({
            title: "Tarefa excluída",
            description: "A tarefa foi removida com sucesso.",
        });
    } catch (error) {
        console.error("Error deleting task: ", error);
        toast({
            title: "Erro ao excluir tarefa",
            description: "Não foi possível remover a tarefa.",
            variant: "destructive",
        });
    }
  }

  const handleOpenDialog = (task?: Task) => {
    setEditingTask(task);
    setIsDialogOpen(true);
  };
  
  const handleCloseDialog = () => {
    setEditingTask(undefined);
    setIsDialogOpen(false);
  }

  const filteredTasks = (status: Task['status'] | 'all') => {
    if (status === 'all') return tasks;
    return tasks.filter(task => task.status === status);
  }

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
                <Button size="sm" className="h-8 gap-1" onClick={() => handleOpenDialog()}>
                    <PlusCircle className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Adicionar Tarefa</span>
                </Button>
              </div>
            </div>
            <Card className="mt-4">
              <TabsContent value="all">
                <CardHeader>
                  <CardTitle>Todas as Tarefas</CardTitle>
                  <CardDescription>Gerencie suas tarefas e mantenha-se em dia com seu trabalho.</CardDescription>
                </CardHeader>
                <CardContent>
                  <TaskTable tasks={filteredTasks('all')} onEdit={handleOpenDialog} onDelete={handleDeleteTask} />
                </CardContent>
              </TabsContent>
              <TabsContent value="to-do">
                 <CardHeader>
                  <CardTitle>A Fazer</CardTitle>
                  <CardDescription>Tarefas que ainda não foram iniciadas.</CardDescription>
                </CardHeader>
                <CardContent>
                  <TaskTable tasks={filteredTasks('A Fazer')} onEdit={handleOpenDialog} onDelete={handleDeleteTask} />
                </CardContent>
              </TabsContent>
              <TabsContent value="in-progress">
                 <CardHeader>
                  <CardTitle>Em Progresso</CardTitle>
                  <CardDescription>Tarefas que estão sendo trabalhadas no momento.</CardDescription>
                </CardHeader>
                <CardContent>
                  <TaskTable tasks={filteredTasks('Em Progresso')} onEdit={handleOpenDialog} onDelete={handleDeleteTask} />
                </CardContent>
              </TabsContent>
              <TabsContent value="done">
                 <CardHeader>
                  <CardTitle>Concluídas</CardTitle>
                  <CardDescription>Tarefas que já foram finalizadas.</CardDescription>
                </CardHeader>
                <CardContent>
                  <TaskTable tasks={filteredTasks('Concluído')} onEdit={handleOpenDialog} onDelete={handleDeleteTask} />
                </CardContent>
              </TabsContent>
            </Card>
          </Tabs>
        </main>
      </div>
      <AddTaskDialog 
        isOpen={isDialogOpen} 
        onOpenChange={setIsDialogOpen}
        onAddTask={handleAddTask}
        onUpdateTask={handleUpdateTask}
        editingTask={editingTask}
      />
    </MainLayout>
  );
}
