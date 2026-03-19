import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
  { month: "Jan", y2023: 7.2, y2024: 6.8 },
  { month: "Mar", y2023: 6.5, y2024: 7.1 },
  { month: "May", y2023: 7.8, y2024: 7.5 },
  { month: "Jul", y2023: 6.9, y2024: 8.1 },
  { month: "Sep", y2023: 7.4, y2024: 7.8 },
];

const SleepChart = () => (
  <Card className="glass">
    <CardHeader className="pb-2">
      <div className="flex items-center justify-between">
        <CardTitle className="font-display text-sm">Sleep Period Tracking</CardTitle>
        <span className="text-[10px] text-muted-foreground">Yearly</span>
      </div>
    </CardHeader>
    <CardContent>
      <div className="flex gap-4 mb-2">
        <div>
          <p className="text-[9px] text-muted-foreground">Average sleep</p>
          <p className="text-sm font-display font-bold">9 <span className="text-[10px] font-normal text-muted-foreground">hours</span></p>
        </div>
        <div>
          <p className="text-[9px] text-muted-foreground">Deep sleep</p>
          <p className="text-sm font-display font-bold">1.2 <span className="text-[10px] font-normal text-muted-foreground">hours</span></p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={120}>
        <LineChart data={data}>
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }}
          />
          <YAxis hide domain={[5, 10]} />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              fontSize: 10,
            }}
          />
          <Line
            type="monotone"
            dataKey="y2023"
            stroke="hsl(var(--muted-foreground))"
            strokeWidth={2}
            dot={false}
            name="2023"
          />
          <Line
            type="monotone"
            dataKey="y2024"
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            dot={false}
            name="2024"
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="flex gap-4 mt-1 justify-center">
        <div className="flex items-center gap-1 text-[9px] text-muted-foreground">
          <div className="w-3 h-0.5 rounded bg-muted-foreground" /> 2023
        </div>
        <div className="flex items-center gap-1 text-[9px] text-primary">
          <div className="w-3 h-0.5 rounded bg-primary" /> 2024
        </div>
      </div>
    </CardContent>
  </Card>
);

export default SleepChart;
