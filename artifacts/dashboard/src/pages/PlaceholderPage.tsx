import { FileText } from "lucide-react";

export function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex-1 h-full flex items-center justify-center p-8">
      <div className="max-w-md text-center">
        <div className="mx-auto w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center mb-6">
          <FileText className="w-10 h-10 text-muted-foreground/50" />
        </div>
        <h1 className="text-3xl font-display font-bold mb-3">{title}</h1>
        <p className="text-muted-foreground leading-relaxed">
          This page is currently under construction. Check back soon for exciting new features!
        </p>
      </div>
    </div>
  );
}
