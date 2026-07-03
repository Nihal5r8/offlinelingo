import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "#lib/utils.ts"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-accent-base text-bg-primary shadow hover:bg-accent-hover",
        secondary: "border-transparent bg-bg-glass text-text-base hover:bg-bg-glass-hover",
        destructive: "border-transparent bg-status-error text-[oklch(0.12_0.01_260)] shadow hover:bg-status-error/80",
        outline: "text-text-base border-border-subtle",
        success: "border-transparent bg-status-success/20 text-status-success",
        warning: "border-transparent bg-status-warning/20 text-status-warning",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
