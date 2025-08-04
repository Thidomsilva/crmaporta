import MainLayout from '@/components/main-layout';
import { customers, timelineEvents } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Phone, Mail, MessageSquare, Plus, Users } from 'lucide-react';
import { format } from 'date-fns';
import Link from 'next/link';
import AddActivityDialog from '@/components/customers/add-activity-dialog';

const eventIcons = {
  chamada: <Phone className="h-4 w-4" />,
  email: <Mail className="h-4 w-4" />,
  reuniao: <Users className="h-4 w-4" />,
  nota: <MessageSquare className="h-4 w-4" />,
};

export default function CustomerProfilePage({ params }: { params: { id: string } }) {
  const customer = customers.find((c) => c.id === `cust-${params.id}`);

  if (!customer) {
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
                  <span>{format(customer.lastContacted, 'PPP')}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Linha do Tempo de Atividades</CardTitle>
                <AddActivityDialog />
              </CardHeader>
              <CardContent>
                <div className="relative pl-6">
                  <div className="absolute left-[35px] top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
                  {timelineEvents.map((event, index) => (
                    <div key={event.id} className="mb-8 flex items-start">
                       <div className="absolute left-[35px] z-10 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground -translate-x-1/2">
                          {eventIcons[event.type]}
                      </div>
                      <div className="ml-12 w-full">
                          <p className="font-semibold">{event.title}</p>
                          <p className="text-sm text-muted-foreground">{event.description}</p>
                          <div className="text-xs text-muted-foreground mt-1 flex justify-between">
                            <span>por {event.user}</span>
                            <span>{format(event.date, 'PPp')}</span>
                          </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
