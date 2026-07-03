import { Outlet } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Sidebar } from "@/components/shared";

/**
 * Root application layout.
 *
 * Sidebar + main content area with animated page transitions.
 * All routed pages render inside the <Outlet />.
 */
export function RootLayout() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-surface-base">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex flex-1 flex-col overflow-y-auto">
        <div className="mx-auto w-full max-w-6xl flex-1 px-6 py-8 lg:px-10">
          <AnimatePresence mode="wait">
            <Outlet />
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
