import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { QueryProvider, SettingsProvider, HistoryProvider, useSettings } from "@/providers";
import { router } from "@/router";
import { Toaster } from "@/components/ui/sonner";

function AppContent() {
  const { settings } = useSettings();

  // Apply theme class to HTML element
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light");
    root.classList.add("dark");

    // Toggle global CSS animations/hover effects via class
    if (settings.animationsEnabled) {
      root.classList.remove("disable-animations");
    } else {
      root.classList.add("disable-animations");
    }
  }, [settings.animationsEnabled]);

  return (
    <MotionConfig transition={settings.animationsEnabled ? undefined : { duration: 0 }}>
      <QueryProvider>
        <RouterProvider router={router} />
        <Toaster theme="dark" position="bottom-right" />
      </QueryProvider>
    </MotionConfig>
  );
}

/**
 * Root application component.
 *
 * Composes all providers and the router.
 */
export default function App() {
  return (
    <SettingsProvider>
      <HistoryProvider>
        <AppContent />
      </HistoryProvider>
    </SettingsProvider>
  );
}
