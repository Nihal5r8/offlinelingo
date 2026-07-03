import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Languages,
  Home,
  Mic,
  History,
  Settings,
  Info,
} from "lucide-react";
import { cn } from "#lib/utils.ts";
import { ROUTES } from "@/utils";

interface NavItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", path: ROUTES.HOME, icon: Home },
  { label: "Translate", path: ROUTES.TRANSLATE, icon: Mic },
  { label: "History", path: ROUTES.HISTORY, icon: History },
  { label: "Settings", path: ROUTES.SETTINGS, icon: Settings },
  { label: "About", path: ROUTES.ABOUT, icon: Info },
];

/**
 * Sidebar navigation — persistent across all pages.
 *
 * Uses glass morphism aesthetic with active state indicator.
 * Collapsed on mobile, expanded on desktop.
 */
export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="glass-strong flex h-full w-[72px] flex-col items-center py-6 gap-2 lg:w-[240px]">
      {/* Brand */}
      <Link
        to={ROUTES.HOME}
        className="flex items-center gap-3 px-3 py-2 mb-4"
      >
        <div className="flex size-9 items-center justify-center rounded-xl bg-accent-500/15">
          <Languages className="size-5 text-accent-400" />
        </div>
        <span className="hidden text-sm font-semibold text-text-primary lg:block">
          OfflineLingo
        </span>
      </Link>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-1 w-full px-3">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                "hover:bg-surface-overlay hover:text-text-primary",
                isActive
                  ? "text-accent-400"
                  : "text-text-muted"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl bg-accent-500/10 border border-accent-500/20"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Icon className="relative z-10 size-[18px] shrink-0" />
              <span className="relative z-10 hidden lg:block">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 w-full">
        <div className="rounded-xl border border-border-subtle px-3 py-2 text-center">
          <p className="hidden text-[11px] font-medium text-text-muted lg:block">
            100% Offline
          </p>
          <div className="flex items-center justify-center gap-1.5 lg:mt-1">
            <span className="size-1.5 rounded-full bg-signal-success animate-pulse" />
            <span className="hidden text-[11px] text-signal-success lg:block">
              Ready
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
