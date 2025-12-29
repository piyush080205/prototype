'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { monthlyData, chartData } from '@/lib/data';
import { Line, LineChart as RechartsLineChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import { getAIInsights } from '@/app/actions/sustainability';
import { Loader2, Wand2 } from 'lucide-react';

const chartConfig = {
  energy: {
    label: "Energy (kWh)",
    color: "hsl(var(--primary))",
  },
  water: {
    label: "Water (Litres)",
    color: "hsl(var(--accent))",
  },
} as const;

export default function TrendsInsightsPage() {
  const [insights, setInsights] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerateInsights = async () => {
    setIsLoading(true);
    setError('');
    setInsights('');

    const input = {
      energyKWh: monthlyData.current.energyKWh,
      waterLitres: monthlyData.current.waterLitres,
      wasteKg: monthlyData.current.wasteKg,
      transportKm: monthlyData.current.transportKm,
      previousMonthEnergyKWh: monthlyData.previous.energyKWh,
      previousMonthWaterLitres: monthlyData.previous.waterLitres,
      previousMonthWasteKg: monthlyData.previous.wasteKg,
      previousMonthTransportKm: monthlyData.previous.transportKm,
    };
    
    const result = await getAIInsights(input);

    if (result.success) {
      setInsights(result.insights!);
    } else {
      setError(result.error!);
    }
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold font-headline">Trends & Insights</h1>
      <Card>
        <CardHeader>
          <CardTitle>Consumption Trends</CardTitle>
          <CardDescription>Year-over-year sustainability metrics.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[400px] w-full">
            <RechartsLineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }} accessibilityLayer>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
              <YAxis tickFormatter={(value) => `${Number(value) / 1000}k`} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Line dataKey="energy" type="monotone" stroke="var(--color-energy)" strokeWidth={2} dot={false} />
              <Line dataKey="water" type="monotone" stroke="var(--color-water)" strokeWidth={2} dot={false} />
            </RechartsLineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Key Insights (AI-assisted)</CardTitle>
              <CardDescription>AI-powered analysis of your latest data.</CardDescription>
            </div>
            <Button onClick={handleGenerateInsights} disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Generate Insights
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading && <p className="text-muted-foreground">Generating insights...</p>}
          {error && <p className="text-destructive">{error}</p>}
          {insights && (
            <div className="space-y-2 text-sm text-foreground/90">
                {insights.split('\n').filter(line => line.trim() !== '').map((line, i) => (
                    <p key={i}>{line.replace(/^- /, '• ')}</p>
                ))}
            </div>
          )}
          {!isLoading && !insights && !error && (
            <div className="text-center text-muted-foreground py-8">
              <Wand2 className="mx-auto h-12 w-12" />
              <p className="mt-4">Click "Generate Insights" to see an AI-powered analysis.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
