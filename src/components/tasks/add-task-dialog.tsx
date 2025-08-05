
'use client';

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "../ui/calendar";
import { useEffect, useState } from "react";
import type { Task } from "@/lib/types";
import { Timestamp } from "firebase/firestore";

type AddTaskDialogProps = {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onAddTask: (taskData: Omit<Task, 'id' | 'ownerId'>) => void;
    onUpdateTask: (taskId: string, taskData: Omit<Task, 'id' | 'ownerId'>) => void;
    editingTask?: Task;
}

export default function AddTaskDialog({ isOpen, onOpenChange, onAddTask, onUpdateTask, editingTask }: AddTaskDialogProps) {
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState<Task['status']>('A Fazer');
  const [priority, setPriority] = useState<Task['priority']>('Média');
  const [dueDate, setDueDate] = useState<Date | undefined>();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  useEffect(() => {
    const toDate = (date: Date | Timestamp): Date => {
      return date instanceof Timestamp ? date.toDate() : date;
    }
    
    if (editingTask) {
        setTitle(editingTask.title);
        setStatus(editingTask.status);
        setPriority(editingTask.priority);
        setDueDate(editingTask.dueDate ? toDate(editingTask.dueDate) : undefined);
    } else {
        setTitle('');
        setStatus('A Fazer');
        setPriority('Média');
        setDueDate(undefined);
    }
  }, [editingTask, isOpen])

  const handleSubmit = () => {
    if (title && dueDate) {
      const taskData = {
        title,
        status,
        priority,
        dueDate,
      };
      if (editingTask) {
        onUpdateTask(editingTask.id, taskData);
      } else {
        onAddTask(taskData);
      }
    }
  };

  const handleDateSelect = (date: Date | undefined) => {
    setDueDate(date);
    setIsCalendarOpen(false);
  }

  const isSaveDisabled = !title || !dueDate;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{editingTask ? 'Editar Tarefa' : 'Adicionar Nova Tarefa'}</DialogTitle>
          <DialogDescription>
             {editingTask ? 'Atualize os detalhes da tarefa abaixo.' : 'Preencha os detalhes da nova tarefa abaixo.'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Título
            </Label>
            <Input id="title" placeholder="Ex: Follow up com cliente X" className="col-span-3" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">
              Status
            </Label>
            <Select value={status} onValueChange={(value: Task['status']) => setStatus(value)}>
                <SelectTrigger className="col-span-3">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="A Fazer">A Fazer</SelectItem>
                    <SelectItem value="Em Progresso">Em Progresso</SelectItem>
                    <SelectItem value="Concluído">Concluído</SelectItem>
                </SelectContent>
            </Select>
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="priority" className="text-right">
              Prioridade
            </Label>
            <Select value={priority} onValueChange={(value: Task['priority']) => setPriority(value)}>
                <SelectTrigger className="col-span-3">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Baixa">Baixa</SelectItem>
                    <SelectItem value="Média">Média</SelectItem>
                    <SelectItem value="Alta">Alta</SelectItem>
                </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="dueDate" className="text-right">
              Data de Venc.
            </Label>
            <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "col-span-3 justify-start text-left font-normal",
                    !dueDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {dueDate ? format(dueDate, 'PPP', { locale: ptBR }) : <span>Selecione uma data</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={dueDate}
                  onSelect={handleDateSelect}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSubmit} disabled={isSaveDisabled}>{editingTask ? 'Salvar Alterações' : 'Salvar Tarefa'}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
