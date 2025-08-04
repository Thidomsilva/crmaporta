'use client';

import { Funnel, FunnelChart, LabelList, ResponsiveContainer, Tooltip } from 'recharts';
import { funnelData } from '@/lib/data';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { Lead } from '@/lib/types';

const funnelChartData = funnelData.filter(d => d.name !== 'Perdido');

export default function ConversionFunnel() {
  return (
    <div className="h-[350px] w-full">
        <ChartContainer config={{}} className="min-h-[200px] w-full">
            <ResponsiveContainer width="100%" height={350}>
                <FunnelChart layout="vertical">
                    <Tooltip
                        cursor={{ fill: 'hsl(var(--muted))' }}
                        content={<ChartTooltipContent />}
                    />
                    <Funnel dataKey="value" data={funnelChartData} isAnimationActive>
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
