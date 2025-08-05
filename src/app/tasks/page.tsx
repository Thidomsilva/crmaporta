
'use client';

import { File } from 'lucide-react';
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
import { addTask, getTasks } from '@/services/taskService';
import { useToast } from '@/hooks/use-toast';
import { Timestamp } from 'firebase/firestore';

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

const TaskTable = ({ tasks }: { tasks: Task[] }) => (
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
          <TableCell>{formatDistanceToNow(toDate(task.dueDate), { addSuffix: true, locale: ptBR })}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);


export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const tasksFromDb = await getTasks();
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
  }, [toast]);
  
  const handleAddTask = async (taskData: Omit<Task, 'id'>) => {
    try {
      const addedTask = await addTask(taskData);
      setTasks((prevTasks) => [...prevTasks, addedTask]);
       toast({
        title: "Tarefa adicionada",
        description: "A nova tarefa foi adicionada com sucesso.",
      });
    } catch (error) {
       console.error("Error adding task: ", error);
        toast({
          title: "Erro ao adicionar tarefa",
          description: "Não foi possível salvar os dados no banco de dados.",
          variant: "destructive"
        })
    }
  };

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
                <AddTaskDialog onAddTask={handleAddTask} />
              </div>
            </div>
            <Card className="mt-4">
              <TabsContent value="all">
                <CardHeader>
                  <CardTitle>Todas as Tarefas</CardTitle>
                  <CardDescription>Gerencie suas tarefas e mantenha-se em dia com seu trabalho.</CardDescription>
                </CardHeader>
                <CardContent>
                  <TaskTable tasks={filteredTasks('all')} />
                </CardContent>
              </TabsContent>
              <TabsContent value="to-do">
                 <CardHeader>
                  <CardTitle>A Fazer</CardTitle>
                  <CardDescription>Tarefas que ainda não foram iniciadas.</CardDescription>
                </CardHeader>
                <CardContent>
                  <TaskTable tasks={filteredTasks('A Fazer')} />
                </CardContent>
              </TabsContent>
              <TabsContent value="in-progress">
                 <CardHeader>
                  <CardTitle>Em Progresso</CardTitle>
                  <CardDescription>Tarefas que estão sendo trabalhadas no momento.</CardDescription>
                </CardHeader>
                <CardContent>
                  <TaskTable tasks={filteredTasks('Em Progresso')} />
                </CardContent>
              </TabsContent>
              <TabsContent value="done">
                 <CardHeader>
                  <CardTitle>Concluídas</CardTitle>
                  <CardDescription>Tarefas que já foram finalizadas.</CardDescription>
                </CardHeader>
                <CardContent>
                  <TaskTable tasks={filteredTasks('Concluído')} />
                </CardContent>
              </TabsContent>
            </Card>
          </Tabs>
        </main>
      </div>
    </MainLayout>
  );
}
