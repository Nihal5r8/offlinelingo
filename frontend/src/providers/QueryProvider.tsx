import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";

/**
 * Pre-configured TanStack Query client.
 *
 * Conservative defaults for an offline-first application:
 * - No automatic refetching on window focus (user may be offline)
 * - Longer stale time (data doesn't change behind the user's back)
 * - Limited retries with backoff
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 2,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
  },
});

interface QueryProviderProps {
  children: ReactNode;
}

/**
 * Wraps the app with TanStack Query context.
 */
export function QueryProvider({ children }: QueryProviderProps) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
