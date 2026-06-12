import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatNumber } from "@/components/atoms/StatNumber";

// Molecule: label + value composed from atoms.
export function StatCard({
  label,
  value,
  prefix,
  suffix,
  hint,
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  hint?: string;
}) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <StatNumber value={value} prefix={prefix} suffix={suffix} />
        {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
      </CardContent>
    </Card>
  );
}
