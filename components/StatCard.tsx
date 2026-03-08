import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  delay?: number;
}

const StatCard = ({ title, value, change, changeType, icon: Icon, delay = 0 }: StatCardProps) => {
  const changeColor =
    changeType === "positive"
      ? "text-green-600"
      : changeType === "negative"
      ? "text-red-500"
      : "text-muted-foreground";

  return (
    <Card className="animate-fade-in" style={{ animationDelay: `${delay}ms` }}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">{title}</p>
            <p className="text-3xl font-display font-bold mt-2">{value}</p>
            <p className={`text-sm mt-2 font-medium ${changeColor}`}>{change}</p>
          </div>
          <div className="p-3 rounded-lg bg-primary/10">
            <Icon size={22} className="text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;
