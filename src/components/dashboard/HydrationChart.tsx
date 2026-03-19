import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const HydrationChart = () => {
  const goal = 2000;
  const current = 1200;
  const percentage = (current / goal) * 100;
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <Card className="glass">
      <CardHeader className="pb-2">
        <CardTitle className="font-display text-sm">Hydration</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <div className="flex items-center gap-2 mb-3 w-full">
          <span className="text-[10px] text-muted-foreground">goal</span>
          <span className="text-sm font-display font-bold">{goal.toLocaleString()}</span>
          <span className="text-[10px] text-muted-foreground">ml</span>
        </div>
        <div className="relative w-32 h-32">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60" cy="60" r={radius}
              fill="none"
              stroke="hsl(var(--border))"
              strokeWidth="10"
            />
            <circle
              cx="60" cy="60" r={radius}
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-700"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-display font-bold text-primary">{current.toLocaleString()}</span>
            <span className="text-[9px] text-muted-foreground">ml</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default HydrationChart;
