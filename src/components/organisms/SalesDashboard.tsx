import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SALES_BY_YEAR, type YearKey } from "@/lib/sales-data";
import { StatCard } from "@/components/molecules/StatCard";
import { SalesChart, type ChartType } from "@/components/molecules/SalesChart";
import { DashboardControls } from "@/components/molecules/DashboardControls";

export function SalesDashboard() {
  const [year, setYear] = useState<YearKey>("2024");
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [threshold, setThreshold] = useState<number>(80);

  const data = SALES_BY_YEAR[year];

  const { total, avg, peak, aboveCount } = useMemo(() => {
    const total = data.reduce((s, d) => s + d.sales, 0);
    const avg = Math.round(total / data.length);
    const peak = Math.max(...data.map((d) => d.sales));
    const aboveCount = data.filter((d) => d.sales >= threshold).length;
    return { total, avg, peak, aboveCount };
  }, [data, threshold]);

  return (
    <div className="space-y-6">
      <DashboardControls
        year={year}
        onYearChange={setYear}
        chartType={chartType}
        onChartTypeChange={setChartType}
        threshold={threshold}
        onThresholdChange={setThreshold}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label={`Total Sales ${year}`} value={total} />
        <StatCard label="Monthly Average" value={avg} />
        <StatCard label="Peak Month" value={peak} />
        <StatCard
          label="Months ≥ Threshold"
          value={aboveCount}
          prefix=""
          suffix={` / ${data.length}`}
          hint={`Threshold: $${threshold}k`}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="capitalize">{chartType} chart — {year}</CardTitle>
        </CardHeader>
        <CardContent>
          <SalesChart data={data} type={chartType} threshold={threshold} />
        </CardContent>
      </Card>
    </div>
  );
}
