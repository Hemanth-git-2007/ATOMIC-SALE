import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { YEARS, type YearKey } from "@/lib/sales-data";
import type { ChartType } from "./SalesChart";

export function DashboardControls({
  year, onYearChange,
  chartType, onChartTypeChange,
  threshold, onThresholdChange,
}: {
  year: YearKey;
  onYearChange: (y: YearKey) => void;
  chartType: ChartType;
  onChartTypeChange: (c: ChartType) => void;
  threshold: number;
  onThresholdChange: (n: number) => void;
}) {
  const chartTypes: ChartType[] = ["bar", "line", "pie"];

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-wrap gap-2">
        {YEARS.map((y) => (
          <Button
            key={y}
            variant={y === year ? "default" : "outline"}
            onClick={() => onYearChange(y)}
          >
            {y}
          </Button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {chartTypes.map((c) => (
          <Button
            key={c}
            variant={c === chartType ? "default" : "outline"}
            onClick={() => onChartTypeChange(c)}
            className="capitalize"
          >
            {c}
          </Button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <Label htmlFor="threshold" className="text-sm text-muted-foreground">
          Threshold ($k)
        </Label>
        <Input
          id="threshold"
          type="number"
          value={threshold}
          min={0}
          onChange={(e) => onThresholdChange(Number(e.target.value))}
          className="w-28"
        />
      </div>
    </div>
  );
}
