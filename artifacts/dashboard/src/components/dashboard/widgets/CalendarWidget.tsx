import { Widget } from "@workspace/api-client-react";
import { format } from "date-fns";

export function CalendarWidget({ widget }: { widget: Widget }) {
  const today = new Date();
  
  const upcomingEvents = [
    { time: "10:00 AM", title: "Daily Standup", type: "meeting" },
    { time: "02:00 PM", title: "Product Review", type: "review" },
    { time: "04:30 PM", title: "Design Sync", type: "design" },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="mb-4 flex items-center justify-between border-b pb-4">
        <div>
          <h4 className="font-display text-2xl font-bold">{format(today, 'd')}</h4>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">{format(today, 'MMM, yyyy')}</p>
        </div>
        <div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
          {format(today, 'EEEE')}
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-3 pr-2">
        {upcomingEvents.map((event, i) => (
          <div key={i} className="flex gap-3 group relative pl-3">
            <div className="absolute left-0 top-1.5 bottom-0 w-1 bg-primary/20 rounded-full group-hover:bg-primary transition-colors"></div>
            <div className="text-xs font-medium text-muted-foreground w-16 pt-0.5">{event.time}</div>
            <div className="text-sm font-medium text-foreground">{event.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
