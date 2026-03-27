import { useState, useEffect } from "react";
import { AreaChart, Area, ResponsiveContainer, Tooltip, YAxis } from "recharts";
import { format } from "date-fns";
import { CloudRain, Sun, Activity, CheckCircle2 } from "lucide-react";

// Mock Data for specific widgets
const chartData = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 300 },
  { name: 'Wed', value: 550 },
  { name: 'Thu', value: 450 },
  { name: 'Fri', value: 700 },
  { name: 'Sat', value: 650 },
  { name: 'Sun', value: 800 },
];

export function StatsWidget() {
  return (
    <div className="flex flex-col h-full justify-between p-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">Total Revenue</span>
        <span className="text-xs font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md">+14.5%</span>
      </div>
      <div>
        <h3 className="text-3xl font-display font-bold text-foreground mt-2">$45,231.89</h3>
        <p className="text-xs text-muted-foreground mt-1">Compared to $39k last month</p>
      </div>
    </div>
  );
}

export function ChartWidget() {
  return (
    <div className="w-full h-full pt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <Tooltip 
            contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
            itemStyle={{ color: 'hsl(var(--foreground))' }}
          />
          <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CalendarWidget() {
  const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const today = new Date().getDate();
  
  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-4">
        <span className="font-semibold">{format(new Date(), 'MMMM yyyy')}</span>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs mb-2 text-muted-foreground">
        {days.map(d => <div key={d}>{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1 flex-1">
        {Array.from({ length: 30 }).map((_, i) => {
          const isToday = i + 1 === today;
          return (
            <div 
              key={i} 
              className={`flex items-center justify-center text-xs rounded-md ${
                isToday ? 'bg-primary text-primary-foreground font-bold shadow-md' : 'text-foreground hover:bg-muted'
              }`}
            >
              {i + 1}
            </div>
          )
        })}
      </div>
    </div>
  );
}

export function WeatherWidget() {
  return (
    <div className="flex flex-col h-full justify-between p-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">San Francisco</span>
        <Sun className="text-amber-500 w-6 h-6" />
      </div>
      <div className="flex items-end gap-2 mt-4">
        <span className="text-5xl font-display font-bold text-foreground tracking-tighter">72°</span>
        <span className="text-sm text-muted-foreground mb-1">Partly Cloudy</span>
      </div>
      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border/50 text-xs text-muted-foreground">
        <span>H: 75° L: 58°</span>
        <span>Humidity: 45%</span>
      </div>
    </div>
  );
}

export function NotesWidget({ initialTitle = "" }: { initialTitle?: string }) {
  const [note, setNote] = useState("Meeting with design team at 2 PM.\nRemember to review the new mockups for the dashboard.");
  
  return (
    <textarea 
      className="w-full h-full resize-none bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground leading-relaxed"
      placeholder="Type a quick note..."
      value={note}
      onChange={e => setNote(e.target.value)}
      onPointerDown={(e) => e.stopPropagation()} // Prevent drag when typing
    />
  );
}

export function ActivityWidget() {
  const activities = [
    { text: "Deployed v1.0.4 to production", time: "2h ago", icon: CheckCircle2, color: "text-emerald-500" },
    { text: "Database backup completed", time: "5h ago", icon: Activity, color: "text-blue-500" },
    { text: "New user signed up", time: "1d ago", icon: CheckCircle2, color: "text-emerald-500" },
  ];
  return (
    <div className="flex flex-col h-full gap-4 pt-2 overflow-y-auto">
      {activities.map((a, i) => (
        <div key={i} className="flex gap-3 items-start">
          <div className="mt-0.5"><a.icon className={`w-4 h-4 ${a.color}`} /></div>
          <div>
            <p className="text-sm text-foreground">{a.text}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{a.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ClockWidget() {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <span className="text-4xl font-display font-bold tracking-tight text-foreground">
        {format(time, 'HH:mm:ss')}
      </span>
      <span className="text-sm font-medium text-muted-foreground mt-2 uppercase tracking-widest">
        {format(time, 'EEEE, MMM do')}
      </span>
    </div>
  );
}
