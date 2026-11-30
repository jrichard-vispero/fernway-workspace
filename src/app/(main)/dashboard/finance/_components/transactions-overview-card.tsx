"use client";

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatCurrency } from "@/lib/utils";

const DAY_MS = 24 * 60 * 60 * 1000;
const weekStart = Date.UTC(2026, 0, 5);

const chartData = [
  { date: "2026-01-05T02:24:00Z", spend: 2838, budget: 4750 },
  { date: "2026-01-05T08:24:00Z", spend: 4042 },
  { date: "2026-01-05T14:52:48Z", spend: 3232 },
  { date: "2026-01-05T21:07:12Z", spend: 4936 },
  { date: "2026-01-06T03:36:00Z", spend: 4571 },
  { date: "2026-01-06T10:04:48Z", spend: 6523 },
  { date: "2026-01-06T16:19:12Z", spend: 1866 },
  { date: "2026-01-06T22:04:48Z", spend: 4574 },
  { date: "2026-01-07T03:50:24Z", spend: 3809 },
  { date: "2026-01-07T09:36:00Z", spend: 5637, budget: 5500 },
  { date: "2026-01-07T15:21:36Z", spend: 6584 },
  { date: "2026-01-07T21:07:12Z", spend: 5088 },
  { date: "2026-01-08T02:52:48Z", spend: 3223 },
  { date: "2026-01-08T08:24:00Z", spend: 5285 },
  { date: "2026-01-08T13:55:12Z", spend: 5802 },
  { date: "2026-01-08T19:40:48Z", spend: 6269 },
  { date: "2026-01-09T01:12:00Z", spend: 4192 },
  { date: "2026-01-09T06:43:12Z", spend: 6672 },
  { date: "2026-01-09T12:28:48Z", spend: 5488 },
  { date: "2026-01-09T18:00:00Z", spend: 8816 },
  { date: "2026-01-09T23:31:12Z", spend: 6166 },
  { date: "2026-01-10T04:48:00Z", spend: 6404 },
  { date: "2026-01-10T10:04:48Z", spend: 4205, budget: 6750 },
  { date: "2026-01-10T15:21:36Z", spend: 4932 },
  { date: "2026-01-10T20:38:24Z", spend: 3729 },
  { date: "2026-01-11T01:55:12Z", spend: 6343 },
  { date: "2026-01-11T07:12:00Z", spend: 5962 },
  { date: "2026-01-11T12:28:48Z", spend: 8389 },
  { date: "2026-01-11T17:45:36Z", spend: 4063 },
  { date: "2026-01-11T22:04:48Z", spend: 6656, budget: 7250 },
].map((item: { date: string; spend: number; budget?: number }) => ({
  date: item.date,
  spend: item.spend,
  budget: item.budget,
  timestamp: Date.parse(item.date),
}));

const weekdayTicks = Array.from({ length: 7 }, (_, index) => weekStart + (index + 0.5) * DAY_MS);

const weekdayFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  weekday: "long",
});

const formatWeekday = (value: number) => weekdayFormatter.format(new Date(value));

const chartDomain = [weekStart, weekStart + 7 * DAY_MS];
const formatTooltipCurrency = (value: number | string) => formatCurrency(Number(value), { noDecimals: true });

const chartConfig = {
  spend: {
    color: "var(--chart-4)",
    label: "Spend",
  },
  budget: {
    color: "var(--chart-2)",
    label: "Budget",
  },
} satisfies ChartConfig;

export function TransactionsOverviewCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-normal">Spend vs Budget</CardTitle>
        <CardAction>
          <Select defaultValue="weekly">
            <SelectTrigger className="w-28" size="sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="yearly">Yearly</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="h-50 w-full">
          <LineChart accessibilityLayer data={chartData} margin={{ bottom: 0, left: 0, right: 0, top: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              axisLine={false}
              dataKey="timestamp"
              domain={chartDomain}
              scale="time"
              tickFormatter={formatWeekday}
              tickLine={false}
              tickMargin={10}
              ticks={weekdayTicks}
              tick={{ fontSize: 12 }}
              type="number"
            />
            <YAxis hide axisLine={false} tickLine={false} tickMargin={10} tick={{ fontSize: 12 }} />
            <ChartTooltip
              cursor={false}
              content={({ active, payload, label }) => (
                <ChartTooltipContent
                  active={active}
                  hideLabel
                  label={label}
                  payload={payload?.map((item) => ({
                    ...item,
                    value: typeof item.value === "number" ? formatTooltipCurrency(item.value) : item.value,
                  }))}
                />
              )}
            />
            <Line
              connectNulls
              dataKey="budget"
              dot={false}
              stroke="var(--color-budget)"
              strokeDasharray="5 5"
              strokeLinecap="round"
              strokeWidth={1}
              type="linear"
            />
            <Line
              dataKey="spend"
              dot={false}
              stroke="var(--color-spend)"
              strokeLinecap="round"
              strokeWidth={3}
              type="linear"
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
