import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { certificateData } from '@/lib/data';
import { Download, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold font-headline">Reports & Certificates</h1>
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <Card>
          <CardHeader>
            <CardTitle>Generate Reports</CardTitle>
            <CardDescription>Download your official ESG and CSR reports.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center p-4 border rounded-lg">
                <div>
                    <h3 className="font-semibold">ESG Report</h3>
                    <p className="text-sm text-muted-foreground">Environmental, Social, and Governance</p>
                </div>
                <Button>
                    <Download className="mr-2 h-4 w-4" />
                    Generate
                </Button>
            </div>
            <div className="flex justify-between items-center p-4 border rounded-lg">
                <div>
                    <h3 className="font-semibold">CSR Report</h3>
                    <p className="text-sm text-muted-foreground">Corporate Social Responsibility</p>
                </div>
                <Button>
                    <Download className="mr-2 h-4 w-4" />
                    Generate
                </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Certificate of Sustainability</CardTitle>
            <CardDescription>Your verified achievement for the period.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-center justify-center">
            <div className="p-6 border-2 border-dashed rounded-lg text-center w-full bg-accent/10">
                <h2 className="text-lg font-semibold text-accent-foreground">Certificate of Achievement</h2>
                <p className="text-muted-foreground text-sm">is awarded to</p>
                <p className="font-bold text-xl my-2 text-primary">Global University</p>
                <Separator className="my-4" />
                <p className="text-sm">Certificate ID: <span className="font-mono">{certificateData.id}</span></p>
                <p className="text-sm">Validity Period: {certificateData.validity}</p>
                <Badge className="mt-4 bg-accent/20 text-accent-foreground border-accent hover:bg-accent/30">
                    <ShieldCheck className="mr-2 h-4 w-4" />
                    {certificateData.status}
                </Badge>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download Certificate
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
