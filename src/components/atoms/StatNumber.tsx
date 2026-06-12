// Atom: a single formatted statistic number.
export function StatNumber({
  value,
  prefix = "$",
  suffix = "k",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  return (
    <span className="text-3xl font-semibold tracking-tight text-foreground">
      {prefix}
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}
