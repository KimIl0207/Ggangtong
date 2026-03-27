import { Widget } from "@workspace/api-client-react";
import { CloudRain, Droplets, Wind } from "lucide-react";

export function WeatherWidget({ widget }: { widget: Widget }) {
  return (
    <div className="flex flex-col h-full justify-between p-2">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-4xl font-display font-bold text-foreground">72°</h3>
          <p className="text-muted-foreground font-medium">San Francisco, CA</p>
        </div>
        <CloudRain className="w-12 h-12 text-blue-400" />
      </div>
      
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="flex items-center gap-2 bg-muted/50 p-2 rounded-lg">
          <Droplets className="w-4 h-4 text-blue-500" />
          <div>
            <p className="text-xs text-muted-foreground">Humidity</p>
            <p className="text-sm font-semibold">45%</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-muted/50 p-2 rounded-lg">
          <Wind className="w-4 h-4 text-slate-500" />
          <div>
            <p className="text-xs text-muted-foreground">Wind</p>
            <p className="text-sm font-semibold">12 mph</p>
          </div>
        </div>
      </div>
    </div>
  );
}
