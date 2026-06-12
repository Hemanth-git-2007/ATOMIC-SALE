import { createFileRoute } from "@tanstack/react-router";
import { SalesDashboard } from "@/components/organisms/SalesDashboard";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Sales Dashboard | Annual Sales 2022–2024" },
      { name: "description", content: "Interactive sales dashboard with bar, line, and pie charts for 2022, 2023, and 2024." },
      { property: "og:title", content: "Sales Dashboard" },
      { property: "og:description", content: "Annual sales analysis with custom threshold and multiple chart types." },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <header className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Sales Dashboard
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Annual sales overview for 2022, 2023, and 2024 — Kaggle-style mock data.
          </p>
        </header>
        <SalesDashboard />
      </div>
    </main>
  );
}
