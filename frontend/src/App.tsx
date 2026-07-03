import { RouterProvider } from "react-router-dom";
import { QueryProvider } from "@/providers";
import { router } from "@/router";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

/**
 * Root application component.
 *
 * Composes all providers and the router.
 * Additional providers (theme, auth, etc.) wrap here.
 */
export default function App() {
  return (
    <QueryProvider>
      <TooltipProvider delayDuration={300}>
        <RouterProvider router={router} />
        <Toaster theme="dark" position="bottom-right" />
      </TooltipProvider>
    </QueryProvider>
  );
}
