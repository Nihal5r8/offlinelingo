import * as React from "react"
import { motion, type HTMLMotionProps } from "framer-motion"
import { cn } from "#lib/utils.ts"
import { pageTransition, slideUp, staggerContainer, staggerItem } from "@/utils/animations"

/* ── Page Container ────────────────────────────────────────── */

export interface PageContainerProps extends HTMLMotionProps<"div"> {
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full"
  animate?: boolean
}

export const PageContainer = React.forwardRef<HTMLDivElement, PageContainerProps>(
  ({ className, maxWidth = "lg", animate = true, children, ...props }, ref) => {
    const maxWidthClass = {
      sm: "max-w-3xl",
      md: "max-w-5xl",
      lg: "max-w-6xl",
      xl: "max-w-7xl",
      full: "max-w-full",
    }[maxWidth]

    return (
      <motion.div
        ref={ref}
        className={cn("mx-auto w-full flex-1", maxWidthClass, className)}
        {...(animate ? pageTransition : {})}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)
PageContainer.displayName = "PageContainer"

/* ── Section ───────────────────────────────────────────────── */

export interface SectionProps extends HTMLMotionProps<"section"> {
  title?: string
  description?: string
  animate?: boolean
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, title, description, animate = true, children, ...props }, ref) => {
    return (
      <motion.section
        ref={ref}
        className={cn("flex flex-col gap-6 py-6", className)}
        {...(animate ? staggerContainer : {})}
        {...props}
      >
        {(title || description) && (
          <motion.div className="flex flex-col gap-1" {...(animate ? staggerItem : {})}>
            {title && <h2 className="text-section text-text-base">{title}</h2>}
            {description && <p className="text-body text-text-muted">{description}</p>}
          </motion.div>
        )}
        <motion.div className="w-full" {...(animate ? staggerItem : {})}>
          {children}
        </motion.div>
      </motion.section>
    )
  }
)
Section.displayName = "Section"

/* ── Empty State ───────────────────────────────────────────── */

export interface EmptyStateProps extends HTMLMotionProps<"div"> {
  icon?: React.ReactNode
  title: string
  description: string
  action?: React.ReactNode
}

export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ className, icon, title, description, action, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          "flex min-h-[300px] w-full flex-col items-center justify-center gap-4 rounded-[var(--radius-large)] border border-dashed border-border-subtle bg-bg-glass/50 p-8 text-center",
          className
        )}
        {...slideUp}
        {...props}
      >
        {icon && (
          <div className="flex h-16 w-16 items-center justify-center rounded-[var(--radius-medium)] bg-bg-primary text-text-muted shadow-soft">
            {icon}
          </div>
        )}
        <div className="flex max-w-sm flex-col gap-2">
          <h3 className="text-card-title text-text-base">{title}</h3>
          <p className="text-body text-text-muted">{description}</p>
        </div>
        {action && <div className="mt-2">{action}</div>}
      </motion.div>
    )
  }
)
EmptyState.displayName = "EmptyState"
