import { RouterProvider } from "react-router-dom";
import { QueryProvider } from "@/providers";
import { router } from "@/router";

/**
 * Root application component.
 *
 * Composes all providers and the router.
 * Additional providers (theme, auth, etc.) wrap here.
 */
export default function App() {
  return (
    <QueryProvider>
      <RouterProvider router={router} />
    </QueryProvider>
  );
}
