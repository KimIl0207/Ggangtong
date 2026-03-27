import { Widget } from "@workspace/api-client-react";
import { useDraggable } from "@dnd-kit/core";
import { GripHorizontal, X } from "lucide-react";
import { useDeleteWidget } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { getGetWidgetsQueryKey } from "@workspace/api-client-react";
import { StatsWidget } from "./widgets/StatsWidget";
import { ChartWidget } from "./widgets/ChartWidget";
import { WeatherWidget } from "./widgets/WeatherWidget";
import { NotesWidget } from "./widgets/NotesWidget";
import { CalendarWidget } from "./widgets/CalendarWidget";
import { ActivityWidget } from "./widgets/ActivityWidget";
import { ClockWidget } from "./widgets/ClockWidget";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface DraggableWidgetProps {
  widget: Widget;
}

export function DraggableWidget({ widget }: DraggableWidgetProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: widget.id,
    data: widget,
  });

  const queryClient = useQueryClient();
  const deleteMutation = useDeleteWidget({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetWidgetsQueryKey() });
      }
    }
  });

  // Calculate position including drag transform
  const style: React.CSSProperties = {
    position: 'absolute',
    left: `${widget.x}px`,
    top: `${widget.y}px`,
    width: `${widget.w}px`,
    height: `${widget.h}px`,
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    zIndex: isDragging ? 50 : 10,
    touchAction: 'none', // Prevent scrolling while dragging on touch devices
  };

  const renderContent = () => {
    switch (widget.type) {
      case 'stats': return <StatsWidget widget={widget} />;
      case 'chart': return <ChartWidget widget={widget} />;
      case 'weather': return <WeatherWidget widget={widget} />;
      case 'notes': return <NotesWidget widget={widget} />;
      case 'calendar': return <CalendarWidget widget={widget} />;
      case 'activity': return <ActivityWidget widget={widget} />;
      case 'clock': return <ClockWidget widget={widget} />;
      default: return <div className="p-4">Unknown widget type</div>;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      ref={setNodeRef}
      style={style}
      className={`
        group flex flex-col bg-card rounded-2xl border border-border/50 shadow-sm
        hover:shadow-xl hover:border-border transition-shadow duration-300 overflow-hidden
        ${isDragging ? 'shadow-2xl ring-2 ring-primary/50 opacity-90 scale-105 transition-none' : ''}
      `}
    >
      {/* Widget Header / Drag Handle */}
      <div 
        className="flex items-center justify-between px-4 py-3 bg-muted/20 border-b border-border/40 cursor-grab active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <div className="flex items-center gap-2">
          <GripHorizontal className="w-4 h-4 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors" />
          <h3 className="font-semibold text-sm select-none">{widget.title}</h3>
        </div>
        
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-6 w-6 rounded-full opacity-0 group-hover:opacity-100 hover:bg-destructive/10 hover:text-destructive transition-all"
          onPointerDown={(e) => e.stopPropagation()} // Prevent drag when clicking close
          onClick={(e) => {
            e.stopPropagation();
            deleteMutation.mutate({ id: widget.id });
          }}
        >
          <X className="w-3.5 h-3.5" />
        </Button>
      </div>

      {/* Widget Content */}
      <div className="flex-1 p-4 overflow-hidden relative">
        {/* Optional decorative background glow based on widget color */}
        {widget.color && (
          <div 
            className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-5 blur-2xl pointer-events-none"
            style={{ backgroundColor: widget.color }}
          />
        )}
        {renderContent()}
      </div>
    </motion.div>
  );
}
