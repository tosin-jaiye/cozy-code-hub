import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface Props {
  icon: ReactNode;
  label: string;
  value: string;
  unit?: string;
  trend?: string;
  color?: string;
}

const HealthStatCard = ({ icon, label, value, unit, trend }: Props) => (
  <Card className="glass hover:border-primary/30 transition-all">
    <CardContent className="p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
          {icon}
        </div>
        {trend && (
          <span className={`text-xs font-medium ${trend.startsWith("+") ? "text-primary" : "text-destructive"}`}>
            {trend}
          </span>
        )}
      </div>
      <div className="mt-2">
        <span className="text-2xl font-display font-bold">{value}</span>
        {unit && <span className="text-sm text-muted-foreground ml-1">{unit}</span>}
      </div>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
    </CardContent>
  </Card>
);

export default HealthStatCard;
