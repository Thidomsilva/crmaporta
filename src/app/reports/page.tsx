
'use client';

import MainLayout from '@/components/main-layout';
import ConversionFunnel from '@/components/reports/conversion-funnel';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AddLeadDialog from '@/components/dashboard/add-lead-dialog';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { getLeads } from '@/services/leadService';
import { Lead } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

export type FunnelDataPoint = {
  name: string;
  value: number;
  fill: string;
};

const funnelStages: Lead['status'][] = ['Novo Lead', 'Indicação de Cliente', 'Reunião Agendada', 'Conta Aberta', 'Aporte Realizado'];

// Cores baseadas nas variáveis CSS de --chart-
const funnelColors = [
    'hsl(var(--chart-1))',
    'hsl(var(--chart-2))',
    'hsl(var(--chart-3))',
    'hsl(var(--chart-4))',
    'hsl(var(--chart-5))',
];

export default function ReportsPage() {
  const [funnelData, setFunnelData] = useState<FunnelDataPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Esta função de adicionar lead não é usada aqui, mas o diálogo precisa dela.
  // Em um app real, você poderia conectar a um estado global ou revalidar os dados.
  const handleAddLead = () => {
     toast({
        title: "Oportunidade Adicionada",
        description: "A nova oportunidade foi criada. Os dados do relatório serão atualizados em breve.",
      });
  };

  useEffect(() => {
    const fetchLeadData = async () => {
      setLoading(true);
      try {
        const leads = await getLeads();
        const stageCounts = leads.reduce((acc, lead) => {
          if (funnelStages.includes(lead.status)) {
            acc[lead.status] = (acc[lead.status] || 0) + 1;
          }
          return acc;
        }, {} as Record<Lead['status'], number>);
        
        const cumulativeCounts: FunnelDataPoint[] = [];
        let runningTotal = leads.length - (stageCounts['Declinou/Contato Futuro'] || 0) - (stageCounts['Perdido'] || 0);

        funnelStages.forEach((stage, index) => {
          const count = stageCounts[stage] || 0;
          if (index > 0) {
            const prevStage = funnelStages[index - 1];
            runningTotal -= (stageCounts[prevStage] || 0);
          }

          cumulativeCounts.push({
            name: stage,
            value: runningTotal,
            fill: funnelColors[index % funnelColors.length],
          });
        });

        // O funil da recharts funciona melhor se os dados estiverem em ordem decrescente
        const finalFunnelData = funnelStages.map((stage, index) => ({
            name: stage,
            value: stageCounts[stage] || 0,
            fill: funnelColors[index % funnelColors.length],
        })).filter(item => item.value > 0);


        setFunnelData(finalFunnelData);

      } catch (error) {
        console.error("Error fetching lead data for reports:", error);
        toast({
          title: "Erro ao carregar dados do relatório",
          description: "Não foi possível buscar os dados do banco de dados.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchLeadData();
  }, [toast]);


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
          {/* @ts-ignore */}
          <AddLeadDialog onAddLead={handleAddLead} status="Novo Lead">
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
                 {loading ? (
                  <div className="h-[350px] w-full flex items-center justify-center">
                    <Skeleton className="h-full w-full" />
                  </div>
                ) : (
                  <ConversionFunnel data={funnelData} />
                )}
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
