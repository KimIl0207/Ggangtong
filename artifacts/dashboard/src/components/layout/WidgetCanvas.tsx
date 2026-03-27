import { useState } from "react";
import { DndContext, DragEndEvent, DragStartEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { restrictToWindowEdges } from "@dnd-kit/modifiers";
import { useGetWidgets } from "@workspace/api-client-react";
import { useWidgetMutations } from "@/hooks/use-widgets-mutations";
import { DraggableWidget } from "@/components/widgets/DraggableWidget";
import { Plus, LayoutTemplate } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface WidgetCanvasProps {
  onAddWidget: () => void;
}

export function WidgetCanvas({ onAddWidget }: WidgetCanvasProps) {
  const { data: widgets = [], isLoading } = useGetWidgets();
  const { updateWidget, deleteWidget } = useWidgetMutations();
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // Requires 5px movement before dragging starts
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);
    const { active, delta } = event;
    
    if (delta.x !== 0 || delta.y !== 0) {
      const widgetId = parseInt(active.id as string);
      const widget = widgets.find(w => w.id === widgetId);
      
      if (widget) {
        // Snap to a subtle 20px grid
        const snap = 20;
        const rawNewX = widget.x + delta.x;
        const rawNewY = widget.y + delta.y;
        
        const newX = Math.max(0, Math.round(rawNewX / snap) * snap);
        const newY = Math.max(0, Math.round(rawNewY / snap) * snap);

        // Call API
        updateWidget.mutate({
          id: widgetId,
          data: { x: newX, y: newY }
        });
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-dot-pattern">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="flex-1 relative overflow-auto bg-dot-pattern">
      {widgets.length === 0 ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 animate-in fade-in duration-500">
          <div className="w-64 h-64 mb-6 relative">
            <img 
              src={`${import.meta.env.BASE_URL}images/empty-state.png`} 
              alt="Empty dashboard"
              className="w-full h-full object-contain opacity-80 drop-shadow-2xl"
            />
          </div>
          <h2 className="text-2xl font-display font-bold text-foreground mb-2">Blank Canvas</h2>
          <p className="text-muted-foreground max-w-sm mb-8">
            Your dashboard is looking a little empty. Add your first widget to start tracking what matters most.
          </p>
          <button 
            onClick={onAddWidget}
            className="flex items-center gap-2 px-6 py-3 bg-foreground text-background font-semibold rounded-full hover:scale-105 transition-transform shadow-xl hover:shadow-2xl"
          >
            <LayoutTemplate className="w-5 h-5" />
            Populate Dashboard
          </button>
        </div>
      ) : (
        <DndContext 
          sensors={sensors}
          modifiers={[restrictToWindowEdges]}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <AnimatePresence>
            {widgets.map((widget) => (
              <motion.div
                key={widget.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, filter: 'blur(4px)' }}
                transition={{ duration: 0.3 }}
                style={{ position: 'absolute' }} // Wrapper needs to be absolute for framer-motion exit to work smoothly with dnd-kit absolute positioning
              >
                <DraggableWidget 
                  widget={widget} 
                  onDelete={(id) => deleteWidget.mutate({ id })} 
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </DndContext>
      )}
    </div>
  );
}
