
'use client';

import { File, MoreHorizontal, Pencil, PlusCircle, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import MainLayout from '@/components/main-layout';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { format } from 'date-fns';
import Link from 'next/link';
import AddCustomerDialog from '@/components/customers/add-customer-dialog';
import React, { useEffect, useState } from 'react';
import { Customer } from '@/lib/types';
import { addCustomer, getCustomers, updateCustomer, deleteCustomer } from '@/services/customerService';
import { useToast } from '@/hooks/use-toast';
import { Timestamp } from 'firebase/firestore';
import { ptBR } from 'date-fns/locale';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, AlertDialogFooter } from '@/components/ui/alert-dialog';
import { useAuth } from '@/context/auth-context';


const statusColors = {
  Ativo: 'bg-green-500/20 text-green-400 border-green-500/30',
  Cancelado: 'bg-red-500/20 text-red-400 border-red-500/30',
  Inativo: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

const toDate = (date: Date | Timestamp): Date => {
    return date instanceof Timestamp ? date.toDate() : date;
}


export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const { toast } = useToast();
  const [editingCustomer, setEditingCustomer] = useState<Customer | undefined>(undefined);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    const fetchCustomers = async () => {
      try {
        const customersFromDb = await getCustomers(user);
        setCustomers(customersFromDb);
      } catch (error) {
        console.error("Error fetching customers: ", error);
        toast({
          title: "Erro ao carregar clientes",
          description: "Não foi possível buscar os dados do banco de dados.",
          variant: "destructive"
        })
      }
    };
    fetchCustomers();
  }, [toast, user]);
  
  const handleAddCustomer = async (customerData: Omit<Customer, 'id' | 'lastContacted' | 'status' | 'avatar' | 'ownerId'>) => {
    if (!user) return;
    try {
      const newCustomerData: Omit<Customer, 'id'> = {
        ...customerData,
        lastContacted: new Date(),
        status: 'Ativo',
        avatar: `https://placehold.co/40x40/c5e624/111111.png?text=${customerData.name.charAt(0)}`,
        ownerId: user.id,
      }
      const addedCustomer = await addCustomer(newCustomerData);
      setCustomers((prevCustomers) => [addedCustomer, ...prevCustomers]);
       toast({
        title: "Cliente adicionado",
        description: "O novo cliente foi adicionado com sucesso.",
      });
      setIsDialogOpen(false);
    } catch (error) {
       console.error("Error adding customer: ", error);
        toast({
          title: "Erro ao adicionar cliente",
          description: "Não foi possível salvar os dados no banco de dados.",
          variant: "destructive"
        })
    }
  };

  const handleUpdateCustomer = async (customerId: string, customerData: Omit<Customer, 'id' | 'lastContacted' | 'status' | 'avatar' | 'ownerId'>) => {
    if (!user) return;
    try {
        const customerWithOwner = { ...customerData, ownerId: user.id };
        await updateCustomer(customerId, customerWithOwner);
        setCustomers(customers.map(c => c.id === customerId ? {...c, ...customerWithOwner} : c));
        toast({
            title: "Cliente atualizado",
            description: "Os dados do cliente foram atualizados.",
        });
        setEditingCustomer(undefined);
        setIsDialogOpen(false);
    } catch (error) {
        console.error("Error updating customer:", error);
        toast({
            title: "Erro ao atualizar cliente",
            description: "Não foi possível salvar as alterações.",
            variant: "destructive",
        });
    }
  }

  const handleDeleteCustomer = async (customerId: string) => {
    try {
        await deleteCustomer(customerId);
        setCustomers(customers.filter(c => c.id !== customerId));
        toast({
            title: "Cliente excluído",
            description: "O cliente foi removido com sucesso.",
        });
    } catch (error) {
        console.error("Error deleting customer:", error);
        toast({
            title: "Erro ao excluir cliente",
            description: "Não foi possível remover o cliente.",
            variant: "destructive",
        });
    }
  }
  
  const handleOpenDialog = (customer?: Customer) => {
    setEditingCustomer(customer);
    setIsDialogOpen(true);
  }

  const handleCloseDialog = () => {
    setEditingCustomer(undefined);
    setIsDialogOpen(false);
  }

  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 sm:p-8">
        <div className="flex items-center justify-between space-y-2">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Clientes</h1>
                <p className="text-muted-foreground">Aqui está uma lista de seus clientes.</p>
            </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="h-8 gap-1">
              <File className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Exportar</span>
            </Button>
            <Button size="sm" className="h-8 gap-1" onClick={() => handleOpenDialog()}>
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Adicionar Cliente
              </span>
            </Button>
          </div>
        </div>
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Empresa</TableHead>
                  <TableHead>Último Contato</TableHead>
                  <TableHead className='text-right'>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customers.map((customer) => (
                  <TableRow key={customer.id}>
                    <TableCell>
                      <Link href={`/customers/${customer.id}`} className="flex items-center gap-3 group">
                        <Avatar>
                          <AvatarImage src={`https://placehold.co/40x40/c5e624/111111.png?text=${customer.name.charAt(0)}`} alt={customer.name} />
                          <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium group-hover:text-primary">{customer.name}</p>
                          <p className="text-sm text-muted-foreground">{customer.email}</p>
                        </div>
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={statusColors[customer.status]}>
                        {customer.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{customer.company}</TableCell>
                    <TableCell>{format(toDate(customer.lastContacted), 'PPP', { locale: ptBR })}</TableCell>
                    <TableCell className='text-right'>
                        <AlertDialog>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button size="icon" variant="ghost">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => handleOpenDialog(customer)}>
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
                                        Esta ação não pode ser desfeita. Isso excluirá permanentemente o cliente e todos os seus dados.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDeleteCustomer(customer.id)} className='bg-destructive hover:bg-destructive/90'>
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
      <AddCustomerDialog 
        isOpen={isDialogOpen} 
        onOpenChange={handleCloseDialog}
        onAddCustomer={handleAddCustomer}
        onUpdateCustomer={handleUpdateCustomer}
        editingCustomer={editingCustomer}
      />
    </MainLayout>
  );
}
