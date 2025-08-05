
'use client';

import { File, MoreHorizontal, Pencil, PlusCircle, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import MainLayout from '@/components/main-layout';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import React, { useEffect, useState } from 'react';
import { User } from '@/lib/types';
import { addUser, getUsers, updateUser, deleteUser } from '@/services/userService';
import { useToast } from '@/hooks/use-toast';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, AlertDialogFooter } from '@/components/ui/alert-dialog';
import AddUserDialog from '@/components/users/add-user-dialog';

const roleColors = {
  Admin: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  Member: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const { toast } = useToast();
  const [editingUser, setEditingUser] = useState<User | undefined>(undefined);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const usersFromDb = await getUsers();
        setUsers(usersFromDb);
      } catch (error) {
        console.error("Error fetching users: ", error);
        toast({
          title: "Erro ao carregar usuários",
          description: "Não foi possível buscar os dados do banco de dados.",
          variant: "destructive"
        })
      }
    };
    fetchUsers();
  }, [toast]);
  
  const handleAddUser = async (userData: Omit<User, 'id' | 'avatar' | 'authId'>) => {
    try {
      const addedUser = await addUser(userData);
      setUsers((prevUsers) => [addedUser, ...prevUsers]);
       toast({
        title: "Usuário adicionado",
        description: "O novo usuário foi convidado e pode se cadastrar.",
      });
      setIsDialogOpen(false);
    } catch (error) {
       console.error("Error adding user: ", error);
        toast({
          title: "Erro ao adicionar usuário",
          description: "Não foi possível salvar os dados no banco de dados.",
          variant: "destructive"
        })
    }
  };

  const handleUpdateUser = async (userId: string, userData: Omit<User, 'id' | 'avatar' | 'authId'>) => {
    try {
        await updateUser(userId, userData);
        setUsers(users.map(u => u.id === userId ? {...u, ...userData} : u));
        toast({
            title: "Usuário atualizado",
            description: "Os dados do usuário foram atualizados.",
        });
        setEditingUser(undefined);
        setIsDialogOpen(false);
    } catch (error) {
        console.error("Error updating user:", error);
        toast({
            title: "Erro ao atualizar usuário",
            description: "Não foi possível salvar as alterações.",
            variant: "destructive",
        });
    }
  }

  const handleDeleteUser = async (userId: string) => {
    try {
        await deleteUser(userId);
        setUsers(users.filter(u => u.id !== userId));
        toast({
            title: "Usuário excluído",
            description: "O usuário foi removido com sucesso.",
        });
    } catch (error) {
        console.error("Error deleting user:", error);
        toast({
            title: "Erro ao excluir usuário",
            description: "Não foi possível remover o usuário.",
            variant: "destructive",
        });
    }
  }
  
  const handleOpenDialog = (user?: User) => {
    setEditingUser(user);
    setIsDialogOpen(true);
  }

  const handleCloseDialog = () => {
    setEditingUser(undefined);
    setIsDialogOpen(false);
  }

  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 sm:p-8">
        <div className="flex items-center justify-between space-y-2">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Usuários</h1>
                <p className="text-muted-foreground">Gerencie os usuários do sistema.</p>
            </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="h-8 gap-1">
              <File className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Exportar</span>
            </Button>
            <Button size="sm" className="h-8 gap-1" onClick={() => handleOpenDialog()}>
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Adicionar Usuário
              </span>
            </Button>
          </div>
        </div>
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Usuário</TableHead>
                  <TableHead>Função</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className='text-right'>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3 group">
                        <Avatar>
                          <AvatarImage src={`https://placehold.co/40x40/c5e624/111111.png?text=${user.name.charAt(0)}`} alt={user.name} />
                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={roleColors[user.role]}>
                        {user.role}
                      </Badge>
                    </TableCell>
                     <TableCell>
                      <Badge variant="outline" className={user.authId ? 'text-green-500 border-green-500/30' : 'text-yellow-500 border-yellow-500/30'}>
                        {user.authId ? 'Ativo' : 'Pendente'}
                      </Badge>
                    </TableCell>
                    <TableCell className='text-right'>
                        <AlertDialog>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button size="icon" variant="ghost">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => handleOpenDialog(user)}>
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
                                        Esta ação não pode ser desfeita. Isso excluirá permanentemente o registro do usuário.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDeleteUser(user.id)} className='bg-destructive hover:bg-destructive/90'>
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
          </CardContent>
        </Card>
      </div>
      <AddUserDialog 
        isOpen={isDialogOpen} 
        onOpenChange={handleCloseDialog}
        onAddUser={handleAddUser}
        onUpdateUser={handleUpdateUser}
        editingUser={editingUser}
      />
    </MainLayout>
  );
}
