import { FadeIn } from "@/components/animations";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-secondary/30">
      <div className="text-center max-w-md">
        <FadeIn>
          <div className="text-primary font-display font-bold text-8xl mb-6">404</div>
          <h1 className="text-3xl font-display font-medium mb-4">Page not found</h1>
          <p className="text-muted-foreground mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link href="/">
            <Button size="lg" className="rounded-none">Back to Home</Button>
          </Link>
        </FadeIn>
      </div>
    </div>
  );
}
