
'use client';

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Lead } from "@/lib/types";
import { PlusCircle } from "lucide-react";
import React, { useState } from "react";

type AddLeadDialogProps = {
    status?: Lead['status'];
    children?: React.ReactNode;
    onAddLead: (leadData: Omit<Lead, 'id' | 'openingDate' | 'comments' | 'avatar' | 'ownerId'>) => void;
}

const columns: Lead['status'][] = ['Novo Lead', 'Indicação de Cliente', 'Reunião Agendada', 'Conta Aberta', 'Aporte Realizado', 'Declinou/Contato Futuro', 'Perdido'];

export default function AddLeadDialog({ status, children, onAddLead }: AddLeadDialogProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [name, setName] = useState('');
    const [company, setCompany] = useState('');
    const [value, setValue] = useState<number | undefined>(undefined)
    const [currentStatus, setCurrentStatus] = useState(status || 'Novo Lead');

  const trigger = children ? children : (
    <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
            <PlusCircle className="h-5 w-5 text-muted-foreground" />
        </Button>
    </DialogTrigger>
  );

  const handleSubmit = () => {
    if (name && company) {
        const leadData: Omit<Lead, 'id' | 'openingDate' | 'comments' | 'avatar' | 'ownerId'> = {
            name,
            company,
            status: currentStatus,
        };
        if(currentStatus === 'Aporte Realizado' && value) {
            leadData.value = value;
        }
        onAddLead(leadData);
        setIsOpen(false);
        setName('');
        setCompany('');
        setValue(undefined);
        setCurrentStatus(status || 'Novo Lead');
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Adicionar Novo Lead</DialogTitle>
          <DialogDescription>
            Preencha os detalhes do novo lead abaixo.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Nome
            </Label>
            <Input id="name" placeholder="Nome do Lead" className="col-span-3" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="company" className="text-right">
              Empresa
            </Label>
            <Input id="company" placeholder="Nome da Empresa" className="col-span-3" value={company} onChange={(e) => setCompany(e.target.value)} />
          </div>
           {currentStatus === 'Aporte Realizado' && (
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="value" className="text-right">
                Valor
              </Label>
              <Input id="value" type="number" placeholder="5000" className="col-span-3" value={value || ''} onChange={(e) => setValue(parseFloat(e.target.value))} />
            </div>
          )}
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">
              Status
            </Label>
            <Select value={currentStatus} onValueChange={(value: Lead['status']) => setCurrentStatus(value)}>
                <SelectTrigger className="col-span-3">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {columns.map(col => <SelectItem key={col} value={col}>{col}</SelectItem>)}
                </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSubmit}>Salvar Lead</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
