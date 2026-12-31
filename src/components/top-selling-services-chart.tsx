"use client";

import { Bar, BarChart, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const chartData = [
  { service: "Corte + barba", quantity: 86 },
  { service: "Corte degradê", quantity: 70 },
  { service: "Barba completa", quantity: 42 },
  { service: "Pigmentação", quantity: 22 },
  { service: "Sobrancelha", quantity: 16 },
];

const chartConfig = {
  quantity: {
    label: "Quantidade",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export function TopSellingServicesChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Serviços mais vendidos</CardTitle>
        <CardDescription>Quantidade no período</CardDescription>
      </CardHeader>

      <CardContent>
        <ChartContainer className="h-40 w-full" config={chartConfig}>
          <BarChart accessibilityLayer data={chartData} layout="vertical" margin={{ left: 0, right: 0 }}>
            <XAxis domain={[0, "dataMax"]} hide type="number" />

            <YAxis
              axisLine={false}
              dataKey="service"
              interval={0}
              tick={{
                fill: "var(--foreground)",
                fontSize: 12,
              }}
              tickLine={false}
              tickMargin={12}
              type="category"
              width={120}
            />

            <YAxis
              axisLine={false}
              dataKey="quantity"
              interval={0}
              orientation="right"
              tick={{
                fill: "var(--foreground)",
                fontSize: 12,
              }}
              tickLine={false}
              tickMargin={12}
              type="category"
              width={36}
              yAxisId="quantity"
            />

            <ChartTooltip content={<ChartTooltipContent />} cursor={false} />

            <Bar dataKey="quantity" fill="var(--color-quantity)" maxBarSize={10} radius={[0, 4, 4, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
