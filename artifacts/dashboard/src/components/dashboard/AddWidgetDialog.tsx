import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { CreateWidgetType, useCreateWidget, getGetWidgetsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { BarChart3, Calculator, CalendarDays, Cloud, FileText, Activity, Clock, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface AddWidgetDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const WIDGET_TEMPLATES = [
  { type: CreateWidgetType.stats, title: "Quick Stats", icon: Calculator, color: "#3b82f6", w: 250, h: 160, desc: "Display key metrics and KPIs" },
  { type: CreateWidgetType.chart, title: "Area Chart", icon: BarChart3, color: "#8b5cf6", w: 500, h: 300, desc: "Visualize trends over time" },
  { type: CreateWidgetType.calendar, title: "Calendar", icon: CalendarDays, color: "#ec4899", w: 320, h: 400, desc: "Upcoming events and schedules" },
  { type: CreateWidgetType.weather, title: "Weather", icon: Cloud, color: "#06b6d4", w: 300, h: 200, desc: "Local weather conditions" },
  { type: CreateWidgetType.notes, title: "Scratchpad", icon: FileText, color: "#f59e0b", w: 300, h: 300, desc: "Quick notes and ideas" },
  { type: CreateWidgetType.activity, title: "Recent Activity", icon: Activity, color: "#10b981", w: 350, h: 350, desc: "Feed of system events" },
  { type: CreateWidgetType.clock, title: "Digital Clock", icon: Clock, color: "#64748b", w: 300, h: 180, desc: "Current time display" },
];

export function AddWidgetDialog({ open, onOpenChange }: AddWidgetDialogProps) {
  const queryClient = useQueryClient();
  
  const createMutation = useCreateWidget({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetWidgetsQueryKey() });
        onOpenChange(false);
      }
    }
  });

  const handleAddWidget = (template: typeof WIDGET_TEMPLATES[0]) => {
    // Generate a semi-random position in the center-ish of the view
    const randomOffset = Math.floor(Math.random() * 50);
    const startX = 100 + randomOffset;
    const startY = 100 + randomOffset;

    createMutation.mutate({
      data: {
        type: template.type,
        title: template.title,
        x: startX,
        y: startY,
        w: template.w,
        h: template.h,
        color: template.color
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl overflow-hidden rounded-3xl p-0 border-border/50">
        <div className="bg-muted/30 p-6 md:p-8 border-b">
          <DialogHeader>
            <DialogTitle className="text-2xl font-display font-bold">Widget Library</DialogTitle>
            <DialogDescription className="text-base mt-2">
              Choose a widget to add to your dashboard canvas. You can move and resize it later.
            </DialogDescription>
          </DialogHeader>
        </div>
        
        <div className="p-6 md:p-8 max-h-[60vh] overflow-y-auto bg-background">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {WIDGET_TEMPLATES.map((template) => (
              <button
                key={template.type}
                onClick={() => handleAddWidget(template)}
                disabled={createMutation.isPending}
                className={cn(
                  "group relative flex flex-col items-start p-5 rounded-2xl border-2 border-transparent bg-muted/30 text-left transition-all duration-300",
                  "hover:bg-card hover:border-primary/50 hover:shadow-lg hover:-translate-y-1",
                  "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                  createMutation.isPending && "opacity-50 cursor-not-allowed"
                )}
              >
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${template.color}15`, color: template.color }}
                >
                  <template.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">{template.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{template.desc}</p>
                
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlusCircle className="w-5 h-5 text-primary" />
                </div>
              </button>
            ))}
          </div>
        </div>
        
        <div className="p-4 border-t bg-muted/10 flex justify-end">
          <Button variant="ghost" onClick={() => onOpenChange(false)} className="rounded-xl">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
