import * as React from "react"
import { cn } from "#lib/utils.ts"

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<"textarea">>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[80px] w-full rounded-[var(--radius-medium)] premium-glass px-3 py-2 text-base text-text-base transition-colors placeholder:text-text-muted focus-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm resize-y",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }
