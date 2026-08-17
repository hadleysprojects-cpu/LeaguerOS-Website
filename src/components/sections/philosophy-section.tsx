import { SectionHeader } from "@/components/ui/section-header"
import { StructuralCard } from "@/components/ui/structural-card"
import { AccentDivider } from "@/components/ui/accent-divider"

/* ==========================================================================
   Principles Data
   ========================================================================== */

interface Principle {
  number: string
  heading: string
  body: string
}

const principles: Principle[] = [
  {
    number: "01",
    heading: "Local-First",
    body: "Everything runs on your machine. No data leaves your device. Your files, your chat history, your API keys — all stored in IndexedDB, never on a remote server. Zero cloud dependency. Total sovereignty over your digital infrastructure.",
  },
  {
    number: "02",
    heading: "Privacy by Default",
    body: "No telemetry. No tracking. No analytics. No surveillance of any kind. Your data is your data. Privacy is not a feature to be enabled — it is the default operating condition. No cloud means no one else's computer has access.",
  },
  {
    number: "03",
    heading: "Data Gravity",
    body: "Data has weight. It accumulates value where it is generated. Local-first means data never leaves the machine, so it compounds in place. Export is always possible. Import is always possible. Lock-in is never possible.",
  },
  {
    number: "04",
    heading: "Instrument-Grade",
    body: "Professional tools for operators who depend on them. Built for reliability and precision — not for demonstrations. No animations that waste GPU cycles. No padding that wastes screen real estate. Every element earns its place on the canvas.",
  },
]

export function PhilosophySection() {
  return (
    <section id="philosophy" className="relative py-24" aria-label="Philosophy">
      <div className="mx-auto w-full max-w-[1440px] px-6">
        <SectionHeader
          eyebrow="Philosophy"
          heading="Operating Principles"
          description="The constraints and convictions that shape every design decision. These are not aspirations — they are requirements."
        />

        <AccentDivider className="mt-8 mb-12" />

        <div className="space-y-6">
          {principles.map((principle) => (
            <StructuralCard key={principle.number}>
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8">
                {/* Number */}
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[rgb(var(--primary))]/10 text-sm font-bold text-[rgb(var(--primary))] font-mono tabular-nums"
                  aria-hidden="true"
                >
                  {principle.number}
                </div>

                <div className="min-w-0 space-y-2">
                  <h3 className="text-base font-semibold tracking-tight text-[rgb(var(--foreground))]">
                    {principle.heading}
                  </h3>
                  <p className="text-sm text-[rgb(var(--muted))] leading-relaxed max-w-prose">
                    {principle.body}
                  </p>
                </div>
              </div>
            </StructuralCard>
          ))}
        </div>
      </div>
    </section>
  )
}
