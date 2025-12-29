'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { monthlyData } from '@/lib/data';
import { AlertCircle, Leaf, Droplets, Trash2, Car } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  month: z.string().min(1, 'Month is required.'),
  energyKWh: z.coerce.number().positive('Must be a positive number.'),
  waterLitres: z.coerce.number().positive('Must be a positive number.'),
  wasteKg: z.coerce.number().positive('Must be a positive number.'),
  transportKm: z.coerce.number().positive('Must be a positive number.'),
});

export default function DataEntryPage() {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      month: '',
      energyKWh: undefined,
      waterLitres: undefined,
      wasteKg: undefined,
      transportKm: undefined,
    },
  });

  const watchedValues = form.watch();

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: 'Data Submitted',
      description: 'Your monthly sustainability data has been recorded.',
    });
    router.push('/dashboard');
  }

  const deviationCheck = (current: number | undefined, previous: number) => {
    if (current === undefined || current === 0) return false;
    return current > previous * 2;
  };
  
  const fields = [
    { name: "energyKWh", label: "Energy (kWh)", icon: Leaf, previous: monthlyData.previous.energyKWh },
    { name: "waterLitres", label: "Water (Litres)", icon: Droplets, previous: monthlyData.previous.waterLitres },
    { name: "wasteKg", label: "Waste (kg)", icon: Trash2, previous: monthlyData.previous.wasteKg },
    { name: "transportKm", label: "Transport (km)", icon: Car, previous: monthlyData.previous.transportKm },
  ] as const;


  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold font-headline">Monthly Data Entry</h1>
      <Card>
        <CardHeader>
          <CardTitle>Enter Sustainability Data</CardTitle>
          <CardDescription>
            Provide the metrics for the selected month. Previous month's data from {monthlyData.previous.month} is shown for reference.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="month"
                render={({ field }) => (
                  <FormItem className="max-w-sm">
                    <FormLabel>Month</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a month" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="December 2023">December 2023</SelectItem>
                        <SelectItem value="January 2024">January 2024</SelectItem>
                        <SelectItem value="February 2024">February 2024</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid md:grid-cols-2 gap-8">
                {fields.map((item) => (
                  <FormField
                    key={item.name}
                    control={form.control}
                    name={item.name}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center"><item.icon className="w-4 h-4 mr-2 text-muted-foreground" />{item.label}</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="0" {...field} />
                        </FormControl>
                        <FormDescription>
                          Previous month: {item.previous.toLocaleString()}
                        </FormDescription>
                        {deviationCheck(watchedValues[item.name], item.previous) && (
                           <Alert variant="destructive" className="mt-2">
                             <AlertCircle className="h-4 w-4" />
                             <AlertTitle>High Deviation Warning</AlertTitle>
                             <AlertDescription>
                               This value is more than double the previous month's. Please verify.
                             </AlertDescription>
                           </Alert>
                        )}
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}
              </div>
              
              <Button type="submit">Submit Data</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
