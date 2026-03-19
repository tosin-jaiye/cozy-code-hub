import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, ResponsiveContainer, Cell } from "recharts";

const data = [
  { day: "M", val: 40 },
  { day: "T", val: 65 },
  { day: "W", val: 80 },
  { day: "TH", val: 55 },
  { day: "F", val: 90 },
  { day: "SA", val: 70 },
  { day: "S", val: 45 },
];

const CheckupProgress = () => (
  <Card className="glass">
    <CardHeader className="pb-2">
      <div className="flex items-center justify-between">
        <CardTitle className="font-display text-sm">Checkup Progress</CardTitle>
        <span className="text-xs text-primary font-medium">↗ 12.5%</span>
      </div>
    </CardHeader>
    <CardContent>
      <ResponsiveContainer width="100%" height={140}>
        <BarChart data={data} barCategoryGap="25%">
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }}
          />
          <Bar dataKey="val" radius={[3, 3, 0, 0]}>
            {data.map((entry, i) => (
              <Cell
                key={i}
                fill={entry.val >= 80 ? "hsl(var(--primary))" : "hsl(var(--foreground) / 0.15)"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </CardContent>
  </Card>
);

export default CheckupProgress;
