import MainLayout from '@/components/main-layout';
import ConversionFunnel from '@/components/reports/conversion-funnel';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ReportsPage() {
  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 sm:p-8">
        <div className="flex items-center justify-between space-y-2">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
            <p className="text-muted-foreground">
              Analyze your sales performance and customer data.
            </p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Conversion Funnel</CardTitle>
                <CardDescription>
                  Track how leads are moving through your sales pipeline.
                </CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <ConversionFunnel />
              </CardContent>
            </Card>
             <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Coming Soon</CardTitle>
                <CardDescription>
                  More detailed reports are on the way.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[350px] w-full flex items-center justify-center bg-muted/50 rounded-lg">
                    <p className="text-muted-foreground">Future reports will appear here.</p>
                </div>
              </CardContent>
            </Card>
        </div>
      </div>
    </MainLayout>
  );
}
