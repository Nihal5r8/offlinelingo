import { useTheme } from "next-themes"
import { Toaster as Sonner } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast premium-glass group-[.toaster]:text-text-base group-[.toaster]:border-border-subtle group-[.toaster]:shadow-floating rounded-[var(--radius-medium)]",
          description: "group-[.toast]:text-text-muted",
          actionButton:
            "group-[.toast]:bg-accent-base group-[.toast]:text-bg-primary group-[.toast]:shadow-glow",
          cancelButton:
            "group-[.toast]:bg-bg-glass group-[.toast]:text-text-muted",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
