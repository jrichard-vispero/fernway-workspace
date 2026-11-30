import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function OverviewKpis() {
  return (
    <div className="bg-card ring-foreground/10 overflow-hidden rounded-xl ring-1">
      <div className="grid grid-cols-1 xl:grid-cols-8">
        <Card className="border-foreground/10 gap-5 overflow-hidden rounded-none border-0 border-b ring-0 xl:col-span-4 xl:border-r">
          <CardHeader>
            <CardTitle className="font-normal">Cash on hand</CardTitle>
          </CardHeader>
          <CardContent className="flex items-end justify-between">
            <div className="space-y-1">
              <div className="text-3xl leading-none tracking-tight">$4.3M</div>
              <p className="text-muted-foreground text-xs">+$312K vs last month</p>
            </div>
            <Badge className="bg-green-500/10 text-green-700 dark:bg-green-500/15 dark:text-green-300">+7.8%</Badge>
          </CardContent>
        </Card>

        <Card className="border-foreground/10 gap-5 overflow-hidden rounded-none border-0 border-b ring-0 xl:col-span-4">
          <CardHeader>
            <CardTitle className="font-normal">Available credit</CardTitle>
          </CardHeader>
          <CardContent className="flex items-end justify-between">
            <div className="flex flex-col gap-1">
              <div className="text-3xl leading-none tracking-tight">$2.5M</div>
              <p className="text-muted-foreground text-xs">$500K drawn on the $3M revolving line</p>
            </div>
            <Badge className="bg-green-500/10 text-green-700 dark:bg-green-500/15 dark:text-green-300">+25.0%</Badge>
          </CardContent>
        </Card>

        <Card className="border-foreground/10 gap-5 overflow-hidden rounded-none border-0 ring-0 xl:col-span-4 xl:border-r">
          <CardHeader>
            <CardTitle className="font-normal">Monthly spend</CardTitle>
          </CardHeader>
          <CardContent className="flex items-end justify-between">
            <div className="flex flex-col gap-1">
              <div className="text-3xl leading-none tracking-tight">$684K</div>
              <p className="text-muted-foreground text-xs">$39K more than last month</p>
            </div>
            <Badge variant="destructive" className="bg-destructive/10 text-destructive">
              +6.0%
            </Badge>
          </CardContent>
        </Card>

        <Card className="gap-5 overflow-hidden rounded-none border-0 ring-0 xl:col-span-4">
          <CardHeader>
            <CardTitle className="font-normal">Gross margin</CardTitle>
          </CardHeader>
          <CardContent className="flex items-end justify-between">
            <div className="flex flex-col gap-1">
              <div className="text-3xl leading-none tracking-tight">54%</div>
              <p className="text-muted-foreground text-xs">Up from 52.6% last month</p>
            </div>
            <Badge className="bg-green-500/10 text-green-700 dark:bg-green-500/15 dark:text-green-300">+1.4%</Badge>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
