// Mock sales data inspired by Kaggle "Superstore" style monthly sales datasets.
// Units: USD thousands.

export type MonthlySale = { month: string; sales: number };
export type YearKey = "2022" | "2023" | "2024";

export const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

export const SALES_BY_YEAR: Record<YearKey, MonthlySale[]> = {
  "2022": [
    { month: "Jan", sales: 42 },
    { month: "Feb", sales: 38 },
    { month: "Mar", sales: 55 },
    { month: "Apr", sales: 61 },
    { month: "May", sales: 49 },
    { month: "Jun", sales: 72 },
    { month: "Jul", sales: 80 },
    { month: "Aug", sales: 65 },
    { month: "Sep", sales: 58 },
    { month: "Oct", sales: 77 },
    { month: "Nov", sales: 92 },
    { month: "Dec", sales: 110 },
  ],
  "2023": [
    { month: "Jan", sales: 51 },
    { month: "Feb", sales: 47 },
    { month: "Mar", sales: 63 },
    { month: "Apr", sales: 70 },
    { month: "May", sales: 68 },
    { month: "Jun", sales: 85 },
    { month: "Jul", sales: 91 },
    { month: "Aug", sales: 78 },
    { month: "Sep", sales: 74 },
    { month: "Oct", sales: 88 },
    { month: "Nov", sales: 105 },
    { month: "Dec", sales: 128 },
  ],
  "2024": [
    { month: "Jan", sales: 62 },
    { month: "Feb", sales: 59 },
    { month: "Mar", sales: 74 },
    { month: "Apr", sales: 82 },
    { month: "May", sales: 79 },
    { month: "Jun", sales: 97 },
    { month: "Jul", sales: 108 },
    { month: "Aug", sales: 95 },
    { month: "Sep", sales: 89 },
    { month: "Oct", sales: 103 },
    { month: "Nov", sales: 121 },
    { month: "Dec", sales: 145 },
  ],
};

export const YEARS: YearKey[] = ["2022", "2023", "2024"];
