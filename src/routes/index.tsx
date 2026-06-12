import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sales Analytics — 2022 / 2023 / 2024" },
      { name: "description", content: "Interactive sales dashboard built with atomic component structure and Recharts." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-xl text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground">
          Annual Sales Analytics
        </h1>
        <p className="mt-3 text-muted-foreground">
          Explore mock Kaggle-style sales data for 2022, 2023, and 2024 with bar, line, and pie charts plus a custom threshold filter.
        </p>
        <div className="mt-8">
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Open dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
