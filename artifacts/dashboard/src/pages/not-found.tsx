import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <div className="text-center max-w-md px-6">
        <AlertCircle className="mx-auto h-20 w-20 text-destructive/50 mb-6" />
        <h1 className="text-5xl font-display font-bold text-foreground mb-4">404</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <Link href="/">
          <Button size="lg" className="rounded-xl font-semibold shadow-lg shadow-primary/20">
            Return to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
}
