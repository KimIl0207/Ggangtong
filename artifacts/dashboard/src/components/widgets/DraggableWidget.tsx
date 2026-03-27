import { useDraggable } from "@dnd-kit/core";
import { GripHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Widget } from "@workspace/api-client-react";
import { 
  StatsWidget, 
  ChartWidget, 
  CalendarWidget, 
  WeatherWidget, 
  NotesWidget, 
  ActivityWidget, 
  ClockWidget 
} from "./WidgetComponents";

interface DraggableWidgetProps {
  widget: Widget;
  onDelete: (id: number) => void;
}

export function DraggableWidget({ widget, onDelete }: DraggableWidgetProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: widget.id.toString(),
    data: widget
  });

  const style = {
    position: 'absolute' as const,
    left: widget.x,
    top: widget.y,
    width: widget.w,
    height: widget.h,
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    zIndex: isDragging ? 50 : 10,
  };

  const renderContent = () => {
    switch (widget.type) {
      case 'stats': return <StatsWidget />;
      case 'chart': return <ChartWidget />;
      case 'calendar': return <CalendarWidget />;
      case 'weather': return <WeatherWidget />;
      case 'notes': return <NotesWidget initialTitle={widget.title} />;
      case 'activity': return <ActivityWidget />;
      case 'clock': return <ClockWidget />;
      default: return <div className="text-sm text-muted-foreground">Unknown Widget</div>;
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "bg-card border border-border/60 shadow-lg rounded-2xl flex flex-col group transition-shadow",
        isDragging ? "shadow-2xl shadow-primary/20 border-primary/50 opacity-90 scale-[1.02]" : "hover:shadow-xl hover:border-border"
      )}
    >
      {/* Handle & Header */}
      <div 
        className="h-10 flex items-center justify-between px-3 border-b border-border/50 bg-muted/30 rounded-t-2xl cursor-grab active:cursor-grabbing"
        {...attributes} 
        {...listeners}
      >
        <div className="flex items-center gap-2">
          <GripHorizontal className="w-4 h-4 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors" />
          <span className="text-xs font-semibold text-foreground/80">{widget.title}</span>
        </div>
        
        <button
          onPointerDown={(e) => e.stopPropagation()} // prevent dragging when clicking X
          onClick={() => onDelete(widget.id)}
          className="p-1.5 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 overflow-hidden">
        {renderContent()}
      </div>
    </div>
  );
}
