
'use client';

import { File } from 'lucide-react';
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
import { addCustomer, getCustomers } from '@/services/customerService';
import { useToast } from '@/hooks/use-toast';
import { Timestamp } from 'firebase/firestore';
import { ptBR } from 'date-fns/locale';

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

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const customersFromDb = await getCustomers();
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
  }, [toast]);
  
  const handleAddCustomer = async (customerData: Omit<Customer, 'id' | 'lastContacted' | 'status' | 'avatar'>) => {
    try {
      const newCustomerData: Omit<Customer, 'id'> = {
        ...customerData,
        lastContacted: new Date(),
        status: 'Ativo',
        avatar: `https://placehold.co/40x40/c5e624/111111.png?text=${customerData.name.charAt(0)}`
      }
      const addedCustomer = await addCustomer(newCustomerData);
      setCustomers((prevCustomers) => [...prevCustomers, addedCustomer]);
       toast({
        title: "Cliente adicionado",
        description: "O novo cliente foi adicionado com sucesso.",
      });
    } catch (error) {
       console.error("Error adding customer: ", error);
        toast({
          title: "Erro ao adicionar cliente",
          description: "Não foi possível salvar os dados no banco de dados.",
          variant: "destructive"
        })
    }
  };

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
            <AddCustomerDialog onAddCustomer={handleAddCustomer} />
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
                </TableRow>
              </TableHeader>
              <TableBody>
                {customers.map((customer) => (
                  <TableRow key={customer.id}>
                    <TableCell>
                      <Link href={`/customers/${customer.id.replace('cust-','')}`} className="flex items-center gap-3 group">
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
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
