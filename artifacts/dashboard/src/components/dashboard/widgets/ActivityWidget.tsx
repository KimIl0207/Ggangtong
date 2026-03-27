import { Widget } from "@workspace/api-client-react";
import { CheckCircle2, MessageSquare, Upload } from "lucide-react";

export function ActivityWidget({ widget }: { widget: Widget }) {
  const activities = [
    { icon: Upload, user: "Sarah", action: "uploaded a new file", item: "Q2_Report.pdf", time: "2h ago", color: "text-blue-500", bg: "bg-blue-500/10" },
    { icon: MessageSquare, user: "Mike", action: "commented on", item: "Design Draft", time: "4h ago", color: "text-purple-500", bg: "bg-purple-500/10" },
    { icon: CheckCircle2, user: "System", action: "completed backup", item: "Database", time: "Yesterday", color: "text-emerald-500", bg: "bg-emerald-500/10" },
  ];

  return (
    <div className="flex flex-col h-full pt-2">
      <div className="space-y-4">
        {activities.map((act, i) => (
          <div key={i} className="flex gap-3 items-start">
            <div className={`p-2 rounded-full shrink-0 ${act.bg}`}>
              <act.icon className={`w-4 h-4 ${act.color}`} />
            </div>
            <div>
              <p className="text-sm text-foreground">
                <span className="font-semibold">{act.user}</span> {act.action} <span className="font-medium text-primary">{act.item}</span>
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">{act.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
