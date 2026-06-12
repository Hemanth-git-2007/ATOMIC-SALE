import {
  Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, Cell,
  ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine, Legend,
} from "recharts";
import type { MonthlySale } from "@/lib/sales-data";

export type ChartType = "bar" | "line" | "pie";

const PIE_COLORS = [
  "var(--chart-1)", "var(--chart-2)", "var(--chart-3)",
  "var(--chart-4)", "var(--chart-5)",
];

export function SalesChart({
  data,
  type,
  threshold,
}: {
  data: MonthlySale[];
  type: ChartType;
  threshold: number;
}) {
  if (type === "pie") {
    return (
      <ResponsiveContainer width="100%" height={360}>
        <PieChart>
          <Tooltip />
          <Legend />
          <Pie
            data={data}
            dataKey="sales"
            nameKey="month"
            outerRadius={120}
            label={(entry: { name?: string }) => entry.name ?? ""}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    );
  }

  if (type === "line") {
    return (
      <ResponsiveContainer width="100%" height={360}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="month" stroke="var(--muted-foreground)" />
          <YAxis stroke="var(--muted-foreground)" />
          <Tooltip />
          <ReferenceLine y={threshold} stroke="var(--destructive)" strokeDasharray="4 4" label="Threshold" />
          <Line type="monotone" dataKey="sales" stroke="var(--chart-1)" strokeWidth={2.5} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={360}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey="month" stroke="var(--muted-foreground)" />
        <YAxis stroke="var(--muted-foreground)" />
        <Tooltip />
        <ReferenceLine y={threshold} stroke="var(--destructive)" strokeDasharray="4 4" label="Threshold" />
        <Bar dataKey="sales" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
