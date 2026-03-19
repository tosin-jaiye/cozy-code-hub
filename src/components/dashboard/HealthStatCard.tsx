import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface Props {
  icon: ReactNode;
  label: string;
  value: string;
  unit?: string;
  trend?: string;
}

const HealthStatCard = ({ icon, label, value, unit, trend }: Props) => (
  <Card className="glass hover:border-primary/30 transition-all">
    <CardContent className="p-3">
      <div className="flex items-center justify-between mb-1">
        <p className="text-[10px] text-muted-foreground">{label}</p>
        <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center text-primary">
          {icon}
        </div>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-xl font-display font-bold">{value}</span>
        {unit && <span className="text-[10px] text-muted-foreground">{unit}</span>}
      </div>
      {trend && (
        <p className={`text-[9px] mt-1 ${trend.startsWith("+") ? "text-primary" : "text-muted-foreground"}`}>
          {trend}
        </p>
      )}
    </CardContent>
  </Card>
);

export default HealthStatCard;
