import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { motion, type HTMLMotionProps } from "framer-motion"
import { cn } from "#lib/utils.ts"
import { buttonPress } from "@/utils/animations"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-[var(--radius-medium)] text-sm font-medium whitespace-nowrap transition-colors focus-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 gap-2",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-accent-hover shadow-glow",
        secondary: "bg-secondary text-secondary-foreground hover:bg-accent-muted border border-border-subtle",
        ghost: "hover:bg-bg-glass-hover text-text-muted hover:text-text-base",
        destructive: "bg-status-error/10 text-status-error hover:bg-status-error/20 border border-status-error/20",
        glass: "premium-glass text-text-base",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 px-3 text-xs rounded-[var(--radius-small)]",
        lg: "h-12 px-8 text-base rounded-[var(--radius-large)]",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "size">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...buttonPress}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
