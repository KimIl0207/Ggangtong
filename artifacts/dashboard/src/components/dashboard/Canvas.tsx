import { useGetWidgets, useUpdateWidget, getGetWidgetsQueryKey } from "@workspace/api-client-react";
import { DndContext, DragEndEvent, MouseSensor, TouchSensor, useSensor, useSensors } from "@dnd-kit/core";
import { useQueryClient } from "@tanstack/react-query";
import { DraggableWidget } from "./DraggableWidget";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CanvasProps {
  onAddWidget: () => void;
}

export function Canvas({ onAddWidget }: CanvasProps) {
  const { data: widgets, isLoading } = useGetWidgets();
  const queryClient = useQueryClient();
  
  const updateMutation = useUpdateWidget({
    mutation: {
      onSuccess: () => {
        // We could optimistically update, but simple invalidation is safer
        queryClient.invalidateQueries({ queryKey: getGetWidgetsQueryKey() });
      }
    }
  });

  // Configure sensors for drag and drop to work well on mouse and touch
  const mouseSensor = useSensor(MouseSensor, {
    activationConstraint: {
      distance: 10, // Require 10px movement before drag starts to allow clicking buttons
    },
  });
  const touchSensor = useSensor(TouchSensor, {
    activationConstraint: {
      delay: 250,
      tolerance: 5,
    },
  });
  const sensors = useSensors(mouseSensor, touchSensor);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, delta } = event;
    
    if (active && delta.x !== 0 || delta.y !== 0) {
      const widget = widgets?.find(w => w.id === active.id);
      if (widget) {
        // Calculate new absolute position
        // Ensure we don't drag off the top/left edge (min 0)
        const newX = Math.max(0, widget.x + delta.x);
        const newY = Math.max(0, widget.y + delta.y);
        
        updateMutation.mutate({
          id: widget.id,
          data: {
            ...widget,
            x: Math.round(newX), // Round to integers for cleaner DB values
            y: Math.round(newY)
          }
        });
        
        // Optimistic UI update for immediate feedback
        queryClient.setQueryData(getGetWidgetsQueryKey(), (oldData: any) => {
          if (!oldData) return oldData;
          return oldData.map((w: any) => 
            w.id === widget.id ? { ...w, x: newX, y: newY } : w
          );
        });
      }
    }
  };

  if (isLoading) {
    return <div className="w-full h-full flex items-center justify-center bg-grid-pattern"><p className="text-muted-foreground animate-pulse">Loading workspace...</p></div>;
  }

  const hasWidgets = widgets && widgets.length > 0;

  return (
    <div className="absolute inset-0 bg-grid-pattern overflow-hidden">
      {!hasWidgets ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-0">
          <div className="bg-card p-8 rounded-3xl shadow-xl border border-border/50 text-center max-w-sm flex flex-col items-center">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
              <PlusCircle className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-display font-bold text-foreground mb-2">Blank Canvas</h2>
            <p className="text-muted-foreground mb-8">Your dashboard is looking a little empty. Add some widgets to start visualizing your data.</p>
            <Button onClick={onAddWidget} size="lg" className="w-full rounded-xl shadow-lg shadow-primary/25">
              Add Your First Widget
            </Button>
          </div>
        </div>
      ) : (
        <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
          {/* A large container to allow scrolling if widgets are placed far out */}
          <div className="relative w-[3000px] h-[3000px]">
            {widgets.map((widget) => (
              <DraggableWidget key={widget.id} widget={widget} />
            ))}
          </div>
        </DndContext>
      )}
    </div>
  );
}
