import { useState } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { AddWidgetDialog } from "../dashboard/AddWidgetDialog";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAddWidgetOpen, setIsAddWidgetOpen] = useState(false);

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        onAddWidget={() => setIsAddWidgetOpen(true)}
      />
      
      <div className="flex flex-1 flex-col overflow-hidden min-w-0">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />
        
        <main className="flex-1 overflow-auto relative">
          {children}
        </main>
      </div>

      <AddWidgetDialog 
        open={isAddWidgetOpen} 
        onOpenChange={setIsAddWidgetOpen} 
      />
    </div>
  );
}
