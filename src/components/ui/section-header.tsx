import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  eyebrow?: string
  heading: string
  description?: string
  className?: string
}

/**
 * Eyebrow label + heading + description block.
 * Inline text eyebrow — no rounded-full pill.
 */
export function SectionHeader({
  eyebrow,
  heading,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {eyebrow && (
        <span className="section-eyebrow">{eyebrow}</span>
      )}
      <h2 className="text-2xl font-semibold tracking-tight text-balance text-[rgb(var(--foreground))]">
        {heading}
      </h2>
      {description && (
        <p className="text-sm text-[rgb(var(--muted))] max-w-prose text-balance leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}
