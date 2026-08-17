import { cn } from "@/lib/utils"

interface AccentDividerProps {
  className?: string
}

/**
 * Full-width horizontal rule. 1px hairline structural border.
 */
export function AccentDivider({ className }: AccentDividerProps) {
  return <hr className={cn("accent-divider", className)} />
}
