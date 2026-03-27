import { Dialog } from "@/components/ui/dialog-custom";
import { BarChart3, Calendar, Cloud, FileText, Activity, Clock, LayoutDashboard } from "lucide-react";
import { type WidgetType } from "@workspace/api-client-react";

interface AddWidgetDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (type: WidgetType, title: string, color: string) => void;
}

const WIDGET_OPTIONS: { type: WidgetType; title: string; icon: any; color: string; desc: string }[] = [
  { type: "stats", title: "Key Metrics", icon: LayoutDashboard, color: "bg-blue-500", desc: "Display critical KPI numbers" },
  { type: "chart", title: "Revenue Chart", icon: BarChart3, color: "bg-violet-500", desc: "Visualize data trends over time" },
  { type: "calendar", title: "Mini Calendar", icon: Calendar, color: "bg-emerald-500", desc: "Quick view of your schedule" },
  { type: "weather", title: "Local Weather", icon: Cloud, color: "bg-sky-500", desc: "Current weather conditions" },
  { type: "notes", title: "Quick Notes", icon: FileText, color: "bg-amber-500", desc: "Scratchpad for quick thoughts" },
  { type: "activity", title: "Activity Feed", icon: Activity, color: "bg-pink-500", desc: "Recent system events" },
  { type: "clock", title: "World Clock", icon: Clock, color: "bg-orange-500", desc: "Current time and date" },
];

export function AddWidgetDialog({ open, onOpenChange, onSelect }: AddWidgetDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-foreground">Add Widget</h2>
        <p className="text-muted-foreground mt-1 text-sm">Choose a widget to add to your dashboard canvas.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto pr-2 pb-2">
        {WIDGET_OPTIONS.map((opt) => (
          <button
            key={opt.type}
            onClick={() => {
              onSelect(opt.type, opt.title, opt.color);
              onOpenChange(false);
            }}
            className="flex items-start gap-4 p-4 rounded-xl border border-border/50 bg-card hover:bg-muted/50 hover:border-primary/50 transition-all duration-200 text-left group"
          >
            <div className={`p-2.5 rounded-lg ${opt.color} text-white shadow-md group-hover:scale-110 transition-transform`}>
              <opt.icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground text-sm">{opt.title}</h4>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{opt.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </Dialog>
  );
}
