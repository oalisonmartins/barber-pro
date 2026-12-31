"use client";

import { Bar, BarChart, XAxis, YAxis } from "recharts";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "./ui/chart";

const chartData = [
  { day: "27", revenue: 620 },
  { day: "28", revenue: 780 },
  { day: "29", revenue: 540 },
  { day: "30", revenue: 910 },
  { day: "01", revenue: 1040 },
  { day: "02", revenue: 1180 },
  { day: "03", revenue: 0 },
  { day: "04", revenue: 690 },
  { day: "05", revenue: 820 },
  { day: "06", revenue: 600 },
  { day: "07", revenue: 980 },
  { day: "08", revenue: 1120 },
  { day: "09", revenue: 1160 },
  { day: "10", revenue: 0 },
];

const chartConfig = {
  revenue: {
    label: "Faturamento",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export function AppChart() {
  return (
    <ChartContainer className="h-56 w-full" config={chartConfig}>
      <BarChart accessibilityLayer data={chartData}>
        <XAxis axisLine={false} dataKey="day" tickLine={false} tickMargin={8} />

        <YAxis
          axisLine={false}
          tickFormatter={(value) => (value >= 1000 ? `R$ ${value / 1000}k` : `R$ ${value}`)}
          tickLine={false}
          tickMargin={8}
          ticks={[0, 400, 800, 1200]}
        />

        <ChartTooltip
          content={
            <ChartTooltipContent
              formatter={(value) =>
                Number(value).toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })
              }
            />
          }
          cursor
        />

        <Bar barSize={28} dataKey="revenue" fill="var(--color-revenue)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}
