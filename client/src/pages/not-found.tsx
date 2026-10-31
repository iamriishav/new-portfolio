import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center bg-paper">
      <Card className="mx-4 w-full max-w-md rounded-card border-rule bg-paper-2 shadow-none">
        <CardContent className="pt-6">
          <div className="mb-4 flex items-center gap-2">
            <AlertCircle className="h-8 w-8 text-bad" aria-hidden />
            <h1 className="text-2xl text-ink">404 Page Not Found</h1>
          </div>

          <p className="mt-4 text-sm text-ink-2">
            Did you forget to add the page to the router?
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
