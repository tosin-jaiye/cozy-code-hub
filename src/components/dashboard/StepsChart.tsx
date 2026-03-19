import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
  { day: "Mon", steps: 8200 },
  { day: "Tue", steps: 6800 },
  { day: "Wed", steps: 10500 },
  { day: "Thu", steps: 7400 },
  { day: "Fri", steps: 9100 },
  { day: "Sat", steps: 12000 },
  { day: "Sun", steps: 5600 },
];

const StepsChart = () => (
  <Card className="glass">
    <CardHeader className="pb-2">
      <CardTitle className="font-display text-base">Daily Steps</CardTitle>
    </CardHeader>
    <CardContent>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data}>
          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
          <YAxis hide />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              fontSize: 12,
            }}
          />
          <Bar dataKey="steps" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </CardContent>
  </Card>
);

export default StepsChart;
