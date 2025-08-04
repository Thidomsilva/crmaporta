import MainLayout from '@/components/main-layout';
import ConversionFunnel from '@/components/reports/conversion-funnel';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AddLeadDialog from '@/components/dashboard/add-lead-dialog';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function ReportsPage() {
  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 sm:p-8">
        <div className="flex items-center justify-between space-y-2">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Relatórios</h1>
            <p className="text-muted-foreground">
              Analise seu desempenho de vendas e dados de clientes.
            </p>
          </div>
          <AddLeadDialog status="Novo Lead">
             <Button size="sm" className="h-8 gap-1">
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Adicionar Oportunidade
                </span>
            </Button>
          </AddLeadDialog>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Funil de Conversão</CardTitle>
                <CardDescription>
                  Acompanhe como os leads estão se movendo pelo seu pipeline de vendas.
                </CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <ConversionFunnel />
              </CardContent>
            </Card>
             <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Em Breve</CardTitle>
                <CardDescription>
                  Relatórios mais detalhados estão a caminho.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[350px] w-full flex items-center justify-center bg-muted/50 rounded-lg">
                    <p className="text-muted-foreground">Futuros relatórios aparecerão aqui.</p>
                </div>
              </CardContent>
            </Card>
        </div>
      </div>
    </MainLayout>
  );
}
