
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
import { User } from "@/lib/types";
import { useEffect, useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

type AddUserDialogProps = {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onAddUser: (userData: Omit<User, 'id' | 'avatar' | 'authId'>) => void;
    onUpdateUser: (userId: string, userData: Omit<User, 'id' | 'avatar' | 'authId'>) => void;
    editingUser?: User;
}

export default function AddUserDialog({ isOpen, onOpenChange, onAddUser, onUpdateUser, editingUser }: AddUserDialogProps) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState<User['role']>('Member');

    useEffect(() => {
        if (editingUser) {
            setName(editingUser.name);
            setEmail(editingUser.email);
            setRole(editingUser.role);
        } else {
            setName('');
            setEmail('');
            setRole('Member');
        }
    }, [editingUser, isOpen]);

    const handleSubmit = () => {
        if (name && email) {
            const userData = { name, email, role };
            if (editingUser) {
                onUpdateUser(editingUser.id, userData);
            } else {
                onAddUser(userData);
            }
        }
    }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{editingUser ? 'Editar Usuário' : 'Adicionar Novo Usuário'}</DialogTitle>
          <DialogDescription>
            {editingUser ? 'Atualize os detalhes do usuário abaixo.' : 'Preencha os detalhes do novo usuário abaixo.'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Nome
            </Label>
            <Input id="name" placeholder="Nome do Usuário" className="col-span-3" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              E-mail
            </Label>
            <Input id="email" type="email" placeholder="email@exemplo.com" className="col-span-3" value={email} onChange={(e) => setEmail(e.target.value)} disabled={!!editingUser} />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="role" className="text-right">
              Função
            </Label>
            <Select value={role} onValueChange={(value: User['role']) => setRole(value)}>
                <SelectTrigger className="col-span-3">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Admin">Admin</SelectItem>
                    <SelectItem value="Member">Member</SelectItem>
                </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSubmit}>{editingUser ? 'Salvar Alterações' : 'Salvar Usuário'}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
