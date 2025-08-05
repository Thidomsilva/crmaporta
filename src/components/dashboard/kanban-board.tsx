
'use client';

import React, { useState, DragEvent } from 'react';
import { MessageSquare, Calendar, Plus, Trash2, Edit, Save, DollarSign } from 'lucide-react';
import type { Lead } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import AddLeadDialog from './add-lead-dialog';
import { Badge } from '../ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Timestamp } from 'firebase/firestore';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, AlertDialogFooter } from '../ui/alert-dialog';

const columns: Lead['status'][] = ['Novo Lead', 'Indicação de Cliente', 'Reunião Agendada', 'Conta Aberta', 'Aporte Realizado', 'Declinou/Contato Futuro', 'Perdido'];

const KanbanCard = ({ 
  lead,
  onUpdateLead,
  onDeleteLead,
}: { 
  lead: Lead,
  onUpdateLead: (leadId: string, updatedLead: Partial<Lead>) => void,
  onDeleteLead: (leadId: string) => void,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [editingComment, setEditingComment] = useState<{ index: number; text: string } | null>(null);


  const handleDragStart = (e: DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('leadId', lead.id);
  };
  
  const handleAddComment = () => {
    if (newComment.trim()) {
      const updatedComments = [...lead.comments, { text: newComment.trim(), date: new Date() }];
      onUpdateLead(lead.id, { comments: updatedComments });
      setNewComment('');
    }
  };

  const handleEditComment = (index: number) => {
    setEditingComment({ index, text: lead.comments[index].text });
  };
  
  const handleSaveComment = (index: number) => {
    if (editingComment) {
      const updatedComments = [...lead.comments];
      updatedComments[index] = { ...updatedComments[index], text: editingComment.text };
      onUpdateLead(lead.id, { comments: updatedComments });
      setEditingComment(null);
    }
  };

  const handleDeleteComment = (index: number) => {
    const updatedComments = lead.comments.filter((_, i) => i !== index);
    onUpdateLead(lead.id, { comments: updatedComments });
  };
  
  const toDate = (date: Date | Timestamp): Date => {
    return date instanceof Timestamp ? date.toDate() : date;
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Card
          draggable
          onDragStart={handleDragStart}
          className="mb-4 bg-card/50 hover:bg-card/90 cursor-grab active:cursor-grabbing"
        >
          <CardHeader className="p-4">
            <div className="flex items-center space-x-3">
              <Avatar className="h-9 w-9">
                <AvatarImage src={lead.avatar} alt={lead.name} />
                <AvatarFallback>{lead.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <CardTitle className="text-base font-medium">{lead.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{lead.company}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-4 pt-0">
             <div className="flex items-center justify-between text-muted-foreground text-xs">
              {lead.status === 'Aporte Realizado' && lead.value && (
                <div className="flex items-center text-sm text-primary font-semibold">
                  <span>{lead.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                </div>
              )}
              <div className="flex items-center gap-4 ml-auto">
                <div className="flex items-center gap-1">
                  <MessageSquare className="h-3 w-3" />
                  <span>{lead.comments.length}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>{format(toDate(lead.openingDate), 'dd/MM')}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              <AvatarImage src={lead.avatar} alt={lead.name} />
              <AvatarFallback>{lead.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              {lead.name}
              <p className="text-sm font-normal text-muted-foreground">{lead.company}</p>
            </div>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
          {lead.status === 'Aporte Realizado' && (
             <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Valor do Aporte</h3>
               <p className="font-semibold text-primary">{lead.value ? lead.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : 'N/A'}</p>
            </div>
          )}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Data de Abertura</h3>
            <p>{format(toDate(lead.openingDate), 'PPP', { locale: ptBR })}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Comentários / Tarefas</h3>
            <div className="space-y-2">
              {lead.comments.map((comment, index) => (
                <div key={index} className="text-sm p-3 rounded-md bg-muted/50 border group relative">
                  {editingComment?.index === index ? (
                    <Textarea 
                      value={editingComment.text}
                      onChange={(e) => setEditingComment({ ...editingComment, text: e.target.value })}
                      className="bg-background"
                    />
                  ) : (
                    <div>
                      <p className="whitespace-pre-wrap">{comment.text}</p>
                      <p className="text-xs text-muted-foreground mt-1">{format(toDate(comment.date), 'PPp', { locale: ptBR })}</p>
                    </div>
                  )}
                  <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {editingComment?.index === index ? (
                       <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleSaveComment(index)}>
                        <Save className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleEditComment(index)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                    )}
                     <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleDeleteComment(index)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
              {lead.comments.length === 0 && (
                <p className="text-sm text-muted-foreground">Nenhum comentário ainda.</p>
              )}
            </div>
             <div className="mt-4 flex gap-2">
                <Textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Adicionar um novo comentário..."
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleAddComment();
                        }
                    }}
                    rows={2}
                />
                <Button onClick={handleAddComment} size="icon">
                    <Plus className="h-4 w-4" />
                </Button>
            </div>
          </div>
        </div>
        <DialogFooter className="pt-4 border-t">
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="w-full sm:w-auto">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Excluir Lead
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Esta ação não pode ser desfeita. Isso irá excluir permanentemente o lead e remover seus dados de nossos servidores.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={() => {
                        onDeleteLead(lead.id)
                        setIsOpen(false)
                    }}>
                        Continuar
                    </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const KanbanColumn = ({
  title,
  leads,
  onDrop,
  onUpdateLead,
  onAddLead,
  onDeleteLead,
}: {
  title: Lead['status'];
  leads: Lead[];
  onDrop: (status: Lead['status'], leadId: string, value?: number) => void;
  onUpdateLead: (leadId: string, updatedLead: Partial<Lead>) => void;
  onAddLead: (leadData: Omit<Lead, 'id' | 'openingDate' | 'comments' | 'avatar'>) => void;
  onDeleteLead: (leadId: string) => void;
}) => {
  const [isOver, setIsOver] = useState(false);
  const [isValueDialogOpen, setIsValueDialogOpen] = useState(false);
  const [currentLeadId, setCurrentLeadId] = useState<string | null>(null);
  const [aporteValue, setAporteValue] = useState<number | undefined>(undefined);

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
    if (leadId) {
       if (title === 'Aporte Realizado') {
        setCurrentLeadId(leadId);
        setIsValueDialogOpen(true);
      } else {
        onDrop(title, leadId);
      }
    }
  };
  
  const handleSaveAporte = () => {
    if (currentLeadId) {
      onDrop('Aporte Realizado', currentLeadId, aporteValue);
    }
    setIsValueDialogOpen(false);
    setCurrentLeadId(null);
    setAporteValue(undefined);
  };

  return (
    <>
      <div
        className={`flex flex-col h-full bg-muted/50 rounded-lg transition-colors duration-200 ${isOver ? 'bg-muted' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <CardHeader className="p-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CardTitle className="text-base font-semibold">{title}</CardTitle>
              <Badge variant="secondary" className="rounded-full">{leads.length}</Badge>
            </div>
            <AddLeadDialog status={title} onAddLead={onAddLead} />
          </div>
        </CardHeader>
        <CardContent className="p-4 overflow-y-auto flex-1">
          {leads.map((lead) => (
            <KanbanCard key={lead.id} lead={lead} onUpdateLead={onUpdateLead} onDeleteLead={onDeleteLead} />
          ))}
        </CardContent>
      </div>
      <Dialog open={isValueDialogOpen} onOpenChange={setIsValueDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Informar Valor do Aporte</DialogTitle>
            <DialogDescription>
              Por favor, insira o valor do aporte para esta oportunidade.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Input
              type="number"
              placeholder="Ex: 5000"
              value={aporteValue || ''}
              onChange={(e) => setAporteValue(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          <Button onClick={handleSaveAporte}>Salvar</Button>
        </DialogContent>
      </Dialog>
    </>
  );
};

type KanbanBoardProps = {
    leads: Lead[];
    onDrop: (newStatus: Lead['status'], leadId: string, value?: number) => void;
    onUpdateLead: (leadId: string, updatedLead: Partial<Lead>) => void;
    onAddLead: (leadData: Omit<Lead, 'id' | 'openingDate' | 'comments' | 'avatar'>) => void;
    onDeleteLead: (leadId: string) => void;
}

export default function KanbanBoard({ leads, onDrop, onUpdateLead, onAddLead, onDeleteLead }: KanbanBoardProps) {

  const groupedLeads = columns.map(status => ({
    status,
    leads: leads.filter(lead => lead.status === status),
  }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-7 gap-6 h-full">
      {groupedLeads.map(({ status, leads }) => (
        <KanbanColumn
          key={status}
          title={status}
          leads={leads}
          onDrop={onDrop}
          onUpdateLead={onUpdateLead}
          onAddLead={onAddLead}
          onDeleteLead={onDeleteLead}
        />
      ))}
    </div>
  );
}

    