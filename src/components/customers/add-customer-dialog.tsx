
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
import { Customer } from "@/lib/types";
import { useEffect, useState } from "react";

type AddCustomerDialogProps = {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onAddCustomer: (customerData: Omit<Customer, 'id' | 'lastContacted' | 'status' | 'avatar' | 'ownerId'>) => void;
    onUpdateCustomer: (customerId: string, customerData: Omit<Customer, 'id' | 'lastContacted' | 'status' | 'avatar' | 'ownerId'>) => void;
    editingCustomer?: Customer;
}

export default function AddCustomerDialog({ isOpen, onOpenChange, onAddCustomer, onUpdateCustomer, editingCustomer }: AddCustomerDialogProps) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [company, setCompany] = useState('');
    const [phone, setPhone] = useState('');

    useEffect(() => {
        if (editingCustomer) {
            setName(editingCustomer.name);
            setEmail(editingCustomer.email);
            setCompany(editingCustomer.company);
            setPhone(editingCustomer.phone);
        } else {
            setName('');
            setEmail('');
            setCompany('');
            setPhone('');
        }
    }, [editingCustomer, isOpen]);

    const handleSubmit = () => {
        if (name && email && company && phone) {
            const customerData = { name, email, company, phone };
            if (editingCustomer) {
                onUpdateCustomer(editingCustomer.id, customerData);
            } else {
                onAddCustomer(customerData);
            }
        }
    }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{editingCustomer ? 'Editar Cliente' : 'Adicionar Novo Cliente'}</DialogTitle>
          <DialogDescription>
            {editingCustomer ? 'Atualize os detalhes do cliente abaixo.' : 'Preencha os detalhes do novo cliente abaixo.'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Nome
            </Label>
            <Input id="name" placeholder="Nome do Cliente" className="col-span-3" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              E-mail
            </Label>
            <Input id="email" type="email" placeholder="email@exemplo.com" className="col-span-3" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="company" className="text-right">
              Empresa
            </Label>
            <Input id="company" placeholder="Nome da Empresa" className="col-span-3" value={company} onChange={(e) => setCompany(e.target.value)} />
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="phone" className="text-right">
              Telefone
            </Label>
            <Input id="phone" placeholder="(11) 99999-9999" className="col-span-3" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSubmit}>{editingCustomer ? 'Salvar Alterações' : 'Salvar Cliente'}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
