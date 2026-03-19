import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
  { time: "10pm", deep: 0, light: 30, rem: 0 },
  { time: "11pm", deep: 40, light: 20, rem: 10 },
  { time: "12am", deep: 70, light: 10, rem: 20 },
  { time: "1am", deep: 80, light: 5, rem: 30 },
  { time: "2am", deep: 60, light: 20, rem: 40 },
  { time: "3am", deep: 50, light: 30, rem: 50 },
  { time: "4am", deep: 70, light: 15, rem: 30 },
  { time: "5am", deep: 40, light: 25, rem: 20 },
  { time: "6am", deep: 20, light: 40, rem: 10 },
];

const SleepChart = () => (
  <Card className="glass">
    <CardHeader className="pb-2">
      <div className="flex items-center justify-between">
        <CardTitle className="font-display text-base">Sleep Tracking</CardTitle>
        <span className="text-xs text-muted-foreground">7h 32m total</span>
      </div>
    </CardHeader>
    <CardContent>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data}>
          <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
          <YAxis hide />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              fontSize: 12,
            }}
          />
          <Area type="monotone" dataKey="deep" stackId="1" stroke="hsl(142, 69%, 38%)" fill="hsl(142, 69%, 38%)" fillOpacity={0.6} />
          <Area type="monotone" dataKey="rem" stackId="1" stroke="hsl(142, 69%, 58%)" fill="hsl(142, 69%, 58%)" fillOpacity={0.4} />
          <Area type="monotone" dataKey="light" stackId="1" stroke="hsl(142, 40%, 70%)" fill="hsl(142, 40%, 70%)" fillOpacity={0.2} />
        </AreaChart>
      </ResponsiveContainer>
      <div className="flex gap-4 mt-2 justify-center">
        {[
          { label: "Deep", color: "bg-[hsl(142,69%,38%)]" },
          { label: "REM", color: "bg-primary" },
          { label: "Light", color: "bg-[hsl(142,40%,70%)]" },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <div className={`w-2 h-2 rounded-full ${l.color}`} />
            {l.label}
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);

export default SleepChart;
