import { useState } from "react";
import { Canvas } from "@/components/dashboard/Canvas";
import { AddWidgetDialog } from "@/components/dashboard/AddWidgetDialog";

export default function Dashboard() {
  const [isAddWidgetOpen, setIsAddWidgetOpen] = useState(false);

  return (
    <div className="relative w-full h-full">
      <Canvas onAddWidget={() => setIsAddWidgetOpen(true)} />
      <AddWidgetDialog open={isAddWidgetOpen} onOpenChange={setIsAddWidgetOpen} />
    </div>
  );
}
