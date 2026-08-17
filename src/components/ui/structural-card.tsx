import { cn } from "@/lib/utils"

interface StructuralCardProps {
  children: React.ReactNode
  className?: string
}

/**
 * The fundamental building block. Solid Deep Charcoal surface (#0A0A0A),
 * single 1px #222222 structural border, sharp 8px corners, minimum 24px
 * internal padding (32px on desktop). No glass morphism. No double-bezel.
 */
export function StructuralCard({ children, className }: StructuralCardProps) {
  return (
    <div className={cn("structural-card", className)}>
      {children}
    </div>
  )
}
