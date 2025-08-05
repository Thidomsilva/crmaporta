
'use client';

import { Funnel, FunnelChart, LabelList, ResponsiveContainer, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import type { FunnelDataPoint } from '@/app/reports/page';


export default function ConversionFunnel({ data }: { data: FunnelDataPoint[] }) {
  if (data.length === 0) {
    return (
      <div className="h-[350px] w-full flex items-center justify-center bg-muted/50 rounded-lg">
        <p className="text-muted-foreground">Não há dados para exibir no funil.</p>
      </div>
    );
  }
  
  return (
    <div className="h-[350px] w-full">
        <ChartContainer config={{}} className="min-h-[200px] w-full">
            <ResponsiveContainer width="100%" height={350}>
                <FunnelChart layout="vertical">
                    <Tooltip
                        cursor={{ fill: 'hsl(var(--muted))' }}
                        content={<ChartTooltipContent />}
                    />
                    <Funnel dataKey="value" data={data} isAnimationActive>
                    <LabelList
                        position="right"
                        dataKey="name"
                        fill="hsl(var(--foreground))"
                        stroke="none"
                        className="font-medium"
                    />
                    <LabelList
                        position="center"
                        dataKey="value"
                        fill="hsl(var(--primary-foreground))"
                        stroke="none"
                        className="font-bold text-lg"
                    />
                    </Funnel>
                </FunnelChart>
            </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
}
