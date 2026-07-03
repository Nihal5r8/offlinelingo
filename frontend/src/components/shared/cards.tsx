import * as React from "react"
import { motion, type HTMLMotionProps } from "framer-motion"
import { cn } from "#lib/utils.ts"
import { cardHover } from "@/utils/animations"

/* ── Glass Card ────────────────────────────────────────────── */

export interface GlassCardProps extends HTMLMotionProps<"div"> {
  hoverable?: boolean
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, hoverable = false, children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn("premium-glass rounded-[var(--radius-large)] p-6", className)}
        {...(hoverable ? cardHover : {})}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)
GlassCard.displayName = "GlassCard"

/* ── Feature Card ──────────────────────────────────────────── */

export interface FeatureCardProps extends GlassCardProps {
  icon?: React.ReactNode
  title: string
  description: string
  action?: React.ReactNode
}

export const FeatureCard = React.forwardRef<HTMLDivElement, FeatureCardProps>(
  ({ className, icon, title, description, action, ...props }, ref) => {
    return (
      <GlassCard ref={ref} className={cn("flex flex-col gap-4", className)} {...props}>
        {icon && (
          <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-medium)] bg-accent-muted text-accent-base">
            {icon}
          </div>
        )}
        <div className="flex flex-col gap-1.5">
          <h3 className="text-card-title text-text-base">{title}</h3>
          <p className="text-body text-text-muted">{description}</p>
        </div>
        {action && <div className="mt-2">{action}</div>}
      </GlassCard>
    )
  }
)
FeatureCard.displayName = "FeatureCard"

/* ── Status Card ───────────────────────────────────────────── */

export interface StatusCardProps extends GlassCardProps {
  label: string
  value: string | React.ReactNode
  status?: "success" | "warning" | "error" | "info"
}

export const StatusCard = React.forwardRef<HTMLDivElement, StatusCardProps>(
  ({ className, label, value, status = "info", ...props }, ref) => {
    return (
      <GlassCard ref={ref} className={cn("flex flex-col gap-1 p-4", className)} {...props}>
        <span className="text-small text-text-subtle uppercase tracking-wider">{label}</span>
        <div className="flex items-center gap-2">
          {status !== "info" && (
            <span
              className={cn("h-2 w-2 rounded-full", {
                "bg-status-success shadow-[0_0_8px_var(--color-status-success)]": status === "success",
                "bg-status-warning shadow-[0_0_8px_var(--color-status-warning)]": status === "warning",
                "bg-status-error shadow-[0_0_8px_var(--color-status-error)]": status === "error",
              })}
            />
          )}
          <span className="text-section text-text-base">{value}</span>
        </div>
      </GlassCard>
    )
  }
)
StatusCard.displayName = "StatusCard"
