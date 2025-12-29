'use client';
import { ArrowUp, Leaf, Droplets } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { sustainabilityData, monthlyData, chartData } from '@/lib/data';
import Link from 'next/link';
import { Bar, BarChart as RechartsBarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';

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

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <div className="flex gap-2">
            <Button asChild><Link href="/dashboard/data-entry">Enter Monthly Data</Link></Button>
            <Button variant="outline" asChild><Link href="/dashboard/reports">View Reports</Link></Button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sustainability Score</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-5xl font-bold">{sustainabilityData.score}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <ArrowUp className="h-3 w-3 mr-1 text-green-500" />
              +2.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Green Campus Level</CardTitle>
            <Badge className="text-sm bg-accent/20 border-accent text-accent-foreground">{sustainabilityData.campusLevel}</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Tier {sustainabilityData.campusLevel === 'Gold' ? 'I' : 'II'}</div>
            <p className="text-xs text-muted-foreground">Next evaluation in 3 months</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Energy Consumption</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyData.current.energyKWh.toLocaleString()} kWh</div>
            <p className="text-xs text-muted-foreground">
              {monthlyData.current.energyKWh < monthlyData.previous.energyKWh ? '↓' : '↑'}{' '}
              {Math.abs(monthlyData.current.energyKWh - monthlyData.previous.energyKWh).toLocaleString()} kWh vs last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Water Consumption</CardTitle>
            <Droplets className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyData.current.waterLitres.toLocaleString()} L</div>
            <p className="text-xs text-muted-foreground">
              {monthlyData.current.waterLitres < monthlyData.previous.waterLitres ? '↓' : '↑'}{' '}
              {Math.abs(monthlyData.current.waterLitres - monthlyData.previous.waterLitres).toLocaleString()} L vs last month
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="col-span-1 lg:col-span-2">
        <CardHeader>
          <CardTitle className="font-headline">Monthly Overview</CardTitle>
          <CardDescription>Energy and water consumption over the last year.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <RechartsBarChart data={chartData} accessibilityLayer>
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
              <YAxis tickFormatter={(value) => `${Number(value) / 1000}k`} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="energy" fill="var(--color-energy)" radius={4} />
              <Bar dataKey="water" fill="var(--color-water)" radius={4} />
            </RechartsBarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
