import { Clock, Send, CheckCircle, TrendingUp, DollarSign, Users } from "lucide-react";
import { Card, CardContent } from "../ui/card";

interface SummaryCardProps {
  title: string;
  value: number | string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  bgColor: string;
  textColor: string;
}

function SummaryCard({ title, value, icon: Icon, bgColor, textColor }: SummaryCardProps) {
  return (
    <Card className="bg-white shadow-sm border-0 rounded-lg">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm mb-1">{title}</p>
            <p className="text-2xl font-semibold text-gray-900">{value}</p>
          </div>
          <div 
            className="p-3 rounded-full"
            style={{ backgroundColor: bgColor }}
          >
            <Icon 
              className="h-6 w-6"
              style={{ color: textColor }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function SummaryCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <SummaryCard
        title="Monthly Revenue"
        value="$285,750"
        icon={DollarSign}
        bgColor="#D1FAE5"
        textColor="#22C55E"
      />
      <SummaryCard
        title="Total Expenses"
        value="$142,280"
        icon={TrendingUp}
        bgColor="#FEF3C7"
        textColor="#D97706"
      />
      <SummaryCard
        title="Active Clients"
        value={68}
        icon={Users}
        bgColor="#DBEAFE"
        textColor="#4F46E5"
      />
      <SummaryCard
        title="Pending Orders"
        value={14}
        icon={Clock}
        bgColor="#FEE2E2"
        textColor="#DC2626"
      />
    </div>
  );
}