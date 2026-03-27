import { Widget } from "@workspace/api-client-react";
import { useState, useEffect } from "react";
import { format } from "date-fns";

export function ClockWidget({ widget }: { widget: Widget }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col h-full items-center justify-center text-center p-4">
      <div className="text-6xl sm:text-7xl font-display font-bold tracking-tighter text-foreground bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
        {format(time, 'HH:mm')}
      </div>
      <div className="text-lg text-muted-foreground font-medium tracking-widest uppercase mt-2">
        {format(time, 'ss')} • {format(time, 'a')}
      </div>
    </div>
  );
}
