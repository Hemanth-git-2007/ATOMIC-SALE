# Sales Analytics Dashboard

An interactive sales dashboard that visualizes annual sales for **2022, 2023, and 2024** using mock Kaggle-style data. Built with **atomic design principles** (atoms → molecules → organisms) and **Recharts** for visualization.

> **Note on stack:** The original brief asked for Next.js 15. This project is hosted on Lovable, which uses **TanStack Start v1** (React 19 + Vite 7 + TypeScript + Tailwind v4) instead of Next.js. The dashboard, atomic structure, charts, filter, and chart-type switcher all work identically — only the routing framework differs (file-based routes under `src/routes/` instead of `app/`).

## What this project does

- **Empty dashboard route** at `/dashboard` that hosts all data components.
- **Three years of monthly sales data** (2022, 2023, 2024) inspired by Kaggle Superstore-style datasets.
- **Multiple chart types** — switch between **bar**, **line**, and **pie** charts at runtime.
- **Custom threshold filter** — type any number; the line/bar charts draw a reference line and the "Months ≥ Threshold" stat updates live.
- **Year switcher** — toggle 2022 / 2023 / 2024.
- **Stat cards** — total sales, monthly average, peak month, and months above threshold.

## Atomic structure

```
src/
├── components/
│   ├── atoms/
│   │   └── StatNumber.tsx          # formatted number primitive
│   ├── molecules/
│   │   ├── StatCard.tsx            # label + StatNumber
│   │   ├── SalesChart.tsx          # Recharts bar/line/pie
│   │   └── DashboardControls.tsx   # year + chart-type + threshold input
│   └── organisms/
│       └── SalesDashboard.tsx      # composes everything
├── lib/
│   └── sales-data.ts               # mock data for 2022/2023/2024
└── routes/
    ├── index.tsx                   # landing page
    └── dashboard.tsx               # empty dashboard page hosting the organism
```

## Possible enhancements (already partly implemented)

- ✅ **Custom Filter Input** — threshold input on the dashboard.
- ✅ **Multiple Chart Types** — bar / line / pie via Recharts.
- ⏳ **API Integration** — currently uses mock data in `src/lib/sales-data.ts`. To fetch from a real API, create a TanStack Start server function (e.g. `src/lib/sales.functions.ts` using `createServerFn`) and call it from `SalesDashboard` via `useQuery`.

## Tech stack

- **TanStack Start v1** (React 19, file-based routing)
- **Vite 7**
- **TypeScript** (strict)
- **Tailwind CSS v4** (CSS-first design tokens in `src/styles.css`)
- **Recharts 3** for charts
- **shadcn/ui** primitives (Button, Card, Input, Label)

## Setup

Requires **Bun** (or Node 20+ with npm).

```bash
# 1. Install dependencies
bun install

# 2. Start the dev server
bun run dev

# 3. Open the app
#    http://localhost:5173/           — landing page
#    http://localhost:5173/dashboard  — the dashboard
```

### Other scripts

```bash
bun run build      # production build
bun run start      # serve production build
bun run lint       # ESLint
```

## Push to your own GitHub

In the Lovable editor: **Plus (+) menu → GitHub → Connect project → Create Repository**. After connecting, every change in Lovable auto-pushes to that repo, and pushes to the repo sync back to Lovable.

To clone locally afterward:

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
bun install
bun run dev
```
