import { Widget } from "@workspace/api-client-react";

export function NotesWidget({ widget }: { widget: Widget }) {
  return (
    <div className="flex flex-col h-full w-full">
      <textarea 
        className="flex-1 w-full resize-none bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground/50 p-2 text-sm leading-relaxed"
        placeholder="Type your notes here... This will auto-save in a real app."
        defaultValue="Meeting with marketing team at 2 PM.&#10;Remember to discuss the Q3 campaign metrics."
      />
    </div>
  );
}
