import { cn } from "@/lib/utils"

interface PageShellProps {
  children: React.ReactNode
  className?: string
}

/**
 * Full-width content wrapper. Centers sections with max-width constraint
 * vs the 1440px content area. Applies consistent horizontal padding.
 */
export function PageShell({ children, className }: PageShellProps) {
  return (
    <div className={cn("mx-auto w-full max-w-[1440px] px-6", className)}>
      {children}
    </div>
  )
}
