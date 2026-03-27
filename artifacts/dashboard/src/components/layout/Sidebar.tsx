import { LayoutDashboard, BarChart3, Settings, HelpCircle, PlusCircle, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onAddWidget: () => void;
}

export function Sidebar({ isOpen, onClose, onAddWidget }: SidebarProps) {
  const [location] = useLocation();

  const navItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Analytics", href: "/analytics", icon: BarChart3 },
    { name: "Settings", href: "/settings", icon: Settings },
    { name: "Help & Support", href: "/help", icon: HelpCircle },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar container */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 transform bg-sidebar border-r border-sidebar-border transition-transform duration-300 ease-in-out md:relative md:translate-x-0 flex flex-col",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex h-16 items-center justify-between px-4 md:hidden border-b border-sidebar-border">
          <span className="font-display font-bold text-lg">Menu</span>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-3">
          <div className="mb-8 px-3">
            <Button 
              onClick={() => {
                onAddWidget();
                if (window.innerWidth < 768) onClose();
              }}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 rounded-xl h-11 flex items-center gap-2 group"
            >
              <PlusCircle className="h-5 w-5 group-hover:rotate-90 transition-transform duration-300" />
              <span className="font-semibold">Add Widget</span>
            </Button>
          </div>

          <nav className="space-y-1.5">
            <div className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Main Menu</div>
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.name} href={item.href} className="block">
                  <div
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                      isActive 
                        ? "bg-primary/10 text-primary" 
                        : "text-sidebar-foreground/70 hover:bg-muted hover:text-sidebar-foreground"
                    )}
                  >
                    <item.icon className={cn("h-5 w-5", isActive ? "text-primary" : "text-muted-foreground")} />
                    {item.name}
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-sidebar-border mt-auto">
          <div className="rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 p-4 border border-primary/10">
            <h4 className="font-semibold text-sm mb-1">Pro Plan Active</h4>
            <p className="text-xs text-muted-foreground mb-3">You have access to all widget types.</p>
            <div className="w-full bg-background rounded-full h-1.5 overflow-hidden">
              <div className="bg-primary h-full w-3/4 rounded-full"></div>
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-right">15/20 widgets used</p>
          </div>
        </div>
      </aside>
    </>
  );
}
