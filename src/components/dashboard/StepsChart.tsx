import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
  { month: "Jan", steps: 7200 },
  { month: "Feb", steps: 5800 },
  { month: "Mar", steps: 9893 },
  { month: "Apr", steps: 6500 },
  { month: "May", steps: 8100 },
  { month: "Jun", steps: 7400 },
  { month: "Jul", steps: 9100 },
  { month: "Aug", steps: 6800 },
  { month: "Sep", steps: 7600 },
];

const StepsChart = () => {
  const maxSteps = Math.max(...data.map((d) => d.steps));

  return (
    <Card className="glass">
      <CardHeader className="pb-2">
        <CardTitle className="font-display text-sm">Daily Steps Taken</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data} barCategoryGap="20%">
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }}
              tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}
            />
            <Tooltip
              contentStyle={{
                background: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                fontSize: 11,
              }}
              formatter={(value: number) => [value.toLocaleString(), "Steps"]}
            />
            <Bar dataKey="steps" radius={[3, 3, 0, 0]}>
              {data.map((entry) => (
                <Cell
                  key={entry.month}
                  fill={entry.steps === maxSteps ? "hsl(var(--primary))" : "hsl(var(--foreground) / 0.2)"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default StepsChart;
