
'use client';

import MainLayout from '@/components/main-layout';
import { notFound } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Phone, Mail, MessageSquare, Users } from 'lucide-react';
import { format } from 'date-fns';
import AddActivityDialog from '@/components/customers/add-activity-dialog';
import { useEffect, useState } from 'react';
import { getCustomerById, addActivity, getActivities } from '@/services/customerService';
import { Customer, TimelineEvent } from '@/lib/types';
import { Timestamp } from 'firebase/firestore';
import { ptBR } from 'date-fns/locale';
import { useToast } from '@/hooks/use-toast';

const eventIcons = {
  chamada: <Phone className="h-4 w-4" />,
  email: <Mail className="h-4 w-4" />,
  reuniao: <Users className="h-4 w-4" />,
  nota: <MessageSquare className="h-4 w-4" />,
};

const toDate = (date: Date | Timestamp): Date => {
    return date instanceof Timestamp ? date.toDate() : date;
}

export default function CustomerProfilePage({ params }: { params: { id: string } }) {
  const [customer, setCustomer] = useState<Customer | undefined | null>(undefined);
  const [activities, setActivities] = useState<TimelineEvent[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const fetchCustomerAndActivities = async () => {
      try {
        const foundCustomer = await getCustomerById(params.id);
        setCustomer(foundCustomer);
        if (foundCustomer) {
            const customerActivities = await getActivities(params.id);
            setActivities(customerActivities);
        }
      } catch (error) {
        console.error("Error fetching customer data:", error);
        setCustomer(null);
        toast({
            title: "Erro ao carregar cliente",
            description: "Não foi possível buscar os dados do cliente.",
            variant: "destructive",
        });
      }
    }
    fetchCustomerAndActivities();
  }, [params.id, toast]);
  
  const handleAddActivity = async (activityData: Omit<TimelineEvent, 'id' | 'user' | 'date'>) => {
    try {
        const newActivity = await addActivity(params.id, {
            ...activityData,
            user: "Usuário Atual", // Em um app real, isso viria do estado de autenticação
            date: new Date(),
        });
        setActivities(prev => [newActivity, ...prev]);
        toast({
            title: "Atividade adicionada",
            description: "A nova atividade foi registrada com sucesso.",
        });
    } catch(error) {
        console.error("Error adding activity:", error);
        toast({
            title: "Erro ao adicionar atividade",
            description: "Não foi possível salvar a nova atividade.",
            variant: "destructive",
        });
    }
  }


  if (customer === undefined) {
    // Loading state
    return <MainLayout><div>Carregando...</div></MainLayout>
  }

  if (customer === null) {
    notFound();
  }

  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 sm:p-8">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="md:col-span-1 space-y-4">
            <Card>
              <CardContent className="pt-6 text-center">
                <Avatar className="mx-auto h-24 w-24 mb-4">
                  <AvatarImage src={`https://placehold.co/96x96/c5e624/111111.png?text=${customer.name.charAt(0)}`} alt={customer.name} />
                  <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h2 className="text-2xl font-bold">{customer.name}</h2>
                <p className="text-muted-foreground">{customer.company}</p>
                <div className="flex justify-center gap-2 mt-4">
                  <Button asChild variant="outline" size="icon">
                    <a href={`tel:${customer.phone}`}><Phone className="h-4 w-4" /></a>
                  </Button>
                  <Button asChild variant="outline" size="icon">
                    <a href={`mailto:${customer.email}`}><Mail className="h-4 w-4" /></a>
                  </Button>
                  <Button variant="outline" size="icon"><MessageSquare className="h-4 w-4" /></Button>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Detalhes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">E-mail</span>
                  <span>{customer.email}</span>
                </div>
                <div className="flex justify-between">
                   <span className="text-muted-foreground">Telefone</span>
                   <span>{customer.phone}</span>
                </div>
                 <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <Badge variant="outline">{customer.status}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Último Contato</span>
                  <span>{format(toDate(customer.lastContacted), 'PPP', { locale: ptBR })}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Linha do Tempo de Atividades</CardTitle>
                <AddActivityDialog onAddActivity={handleAddActivity} />
              </CardHeader>
              <CardContent>
                <div className="relative pl-6">
                  <div className="absolute left-[35px] top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
                  {activities.map((event) => (
                    <div key={event.id} className="mb-8 flex items-start">
                       <div className="absolute left-[35px] z-10 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground -translate-x-1/2">
                          {eventIcons[event.type]}
                      </div>
                      <div className="ml-12 w-full">
                          <p className="font-semibold">{event.title}</p>
                          <p className="text-sm text-muted-foreground">{event.description}</p>
                          <div className="text-xs text-muted-foreground mt-1 flex justify-between">
                            <span>por {event.user}</span>
                            <span>{format(toDate(event.date), 'PPp', { locale: ptBR })}</span>
                          </div>
                      </div>
                    </div>
                  ))}
                   {activities.length === 0 && (
                        <div className="text-center text-muted-foreground py-8">
                            <p>Nenhuma atividade registrada ainda.</p>
                        </div>
                   )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
