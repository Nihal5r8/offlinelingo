import * as React from "react"
import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"
import { cn } from "#lib/utils.ts"

/* ── Status Indicator ──────────────────────────────────────── */

export interface StatusIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  status: "idle" | "active" | "success" | "warning" | "error"
  label?: string
  pulse?: boolean
}

export const StatusIndicator = React.forwardRef<HTMLDivElement, StatusIndicatorProps>(
  ({ status, label, pulse = false, className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("flex items-center gap-2", className)} {...props}>
        <div className="relative flex h-2.5 w-2.5 items-center justify-center">
          {pulse && status !== "idle" && (
            <span
              className={cn("absolute inline-flex h-full w-full animate-ping rounded-full opacity-75", {
                "bg-accent-base": status === "active",
                "bg-status-success": status === "success",
                "bg-status-warning": status === "warning",
                "bg-status-error": status === "error",
              })}
            />
          )}
          <span
            className={cn("relative inline-flex h-2 w-2 rounded-full", {
              "bg-text-muted": status === "idle",
              "bg-accent-base shadow-glow": status === "active",
              "bg-status-success shadow-[0_0_8px_var(--color-status-success)]": status === "success",
              "bg-status-warning shadow-[0_0_8px_var(--color-status-warning)]": status === "warning",
              "bg-status-error shadow-[0_0_8px_var(--color-status-error)]": status === "error",
            })}
          />
        </div>
        {label && <span className="text-small text-text-muted">{label}</span>}
      </div>
    )
  }
)
StatusIndicator.displayName = "StatusIndicator"

/* ── Model Status Chip ─────────────────────────────────────── */

export interface ModelStatusChipProps extends React.HTMLAttributes<HTMLDivElement> {
  modelName: string
  isLoaded: boolean
  isDownloading?: boolean
  progress?: number
}

export const ModelStatusChip = React.forwardRef<HTMLDivElement, ModelStatusChipProps>(
  ({ modelName, isLoaded, isDownloading, progress, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center gap-2 rounded-[var(--radius-small)] border px-2 py-1 text-xs font-medium transition-colors",
          isLoaded 
            ? "border-status-success/30 bg-status-success/10 text-status-success"
            : isDownloading
            ? "border-accent-base/30 bg-accent-muted text-accent-base"
            : "border-border-subtle bg-bg-primary text-text-muted",
          className
        )}
        {...props}
      >
        <span>{modelName}</span>
        {isDownloading && progress !== undefined && (
          <span className="font-mono text-[10px] opacity-80">{progress}%</span>
        )}
      </div>
    )
  }
)
ModelStatusChip.displayName = "ModelStatusChip"

/* ── Loading Spinner ───────────────────────────────────────── */

export const LoadingSpinner = ({ className, size = 24 }: { className?: string; size?: number }) => {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      className={cn("text-accent-base", className)}
      style={{ width: size, height: size }}
    >
      <Loader2 size={size} className="opacity-80" />
    </motion.div>
  )
}
