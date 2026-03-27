import { Widget } from "@workspace/api-client-react";
import { ArrowUpRight, Users, DollarSign, Activity } from "lucide-react";

const STAT_TYPES = {
  users: { label: "Total Users", value: "24,592", change: "+12.5%", icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
  revenue: { label: "Revenue", value: "$45,231", change: "+8.2%", icon: DollarSign, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  activity: { label: "Active Sessions", value: "1,204", change: "+4.1%", icon: Activity, color: "text-amber-500", bg: "bg-amber-500/10" },
};

export function StatsWidget({ widget }: { widget: Widget }) {
  // Pick a random stat type based on ID to simulate different stats
  const statKeys = Object.keys(STAT_TYPES) as (keyof typeof STAT_TYPES)[];
  const stat = STAT_TYPES[statKeys[widget.id % statKeys.length]];
  const Icon = stat.icon;

  return (
    <div className="flex flex-col h-full justify-center p-2">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${stat.bg}`}>
          <Icon className={`w-6 h-6 ${stat.color}`} />
        </div>
        <div className="flex items-center gap-1 text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full text-xs font-semibold">
          <ArrowUpRight className="w-3 h-3" />
          {stat.change}
        </div>
      </div>
      <div>
        <p className="text-muted-foreground text-sm font-medium mb-1">{stat.label}</p>
        <h3 className="text-3xl font-display font-bold text-foreground">{stat.value}</h3>
      </div>
    </div>
  );
}
