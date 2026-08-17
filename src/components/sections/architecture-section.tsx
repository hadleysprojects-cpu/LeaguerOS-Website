import { SectionHeader } from "@/components/ui/section-header"
import { StructuralCard } from "@/components/ui/structural-card"
import { AccentDivider } from "@/components/ui/accent-divider"

/* ==========================================================================
   Architecture Layer Data
   ========================================================================== */

interface Layer {
  id: string
  name: string
  role: string
  description: string
  modelId: string
  agentColor: string
  accentClass: string
}

const layers: Layer[] = [
  {
    id: "claude",
    name: "Claude",
    role: "Intelligence Layer",
    description:
      "Code generation, file reading, document analysis, and structured planning. Direct API access with full MCP tool integration. Handles complex reasoning tasks that require precision and context awareness.",
    modelId: "claude-sonnet-4-6",
    agentColor: "rgb(var(--agent-claude))",
    accentClass: "agent-accent-claude",
  },
  {
    id: "openclaw",
    name: "OpenClaw",
    role: "Execution Layer",
    description:
      "Agent-to-agent communication, session routing, and cross-agent task coordination. Functions as the central router — determines which agent handles which request based on capability matching.",
    modelId: "openclaw-v2",
    agentColor: "rgb(var(--agent-openclaw))",
    accentClass: "agent-accent-openclaw",
  },
  {
    id: "hermes",
    name: "Hermes",
    role: "Research Layer",
    description:
      "Multi-step background workflows, web research, and scheduled aggregation. Runs on OpenRouter using cost-efficient models. Handles long-running asynchronous tasks that do not require real-time interaction.",
    modelId: "nous-research/hermes-3",
    agentColor: "rgb(var(--agent-hermes))",
    accentClass: "agent-accent-hermes",
  },
  {
    id: "memory",
    name: "Memory",
    role: "Self Layer",
    description:
      "Personalized knowledge base. Indexes the Obsidian vault — goals, journal entries, session logs — and injects relevant context into agent prompts. Your data never leaves the machine.",
    modelId: "local-context-v1",
    agentColor: "rgb(var(--agent-memory))",
    accentClass: "agent-accent-memory",
  },
]

export function ArchitectureSection() {
  return (
    <section id="architecture" className="relative py-24" aria-label="Architecture">
      <div className="mx-auto w-full max-w-[1440px] px-6">
        <SectionHeader
          eyebrow="Architecture"
          heading="The Stack"
          description="Four independent layers. Each with a distinct responsibility. Zero overlap in failure domains."
        />

        <AccentDivider className="mt-8 mb-12" />

        {/* Layer stack */}
        <div className="space-y-6">
          {layers.map((layer) => (
            <StructuralCard key={layer.id} className={layer.accentClass}>
              <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                {/* Agent identity badge */}
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg text-white font-bold text-lg"
                  style={{ backgroundColor: layer.agentColor }}
                  aria-hidden="true"
                >
                  {layer.name[0]}
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <div>
                    <div className="flex items-baseline gap-3 flex-wrap">
                      <h3 className="text-lg font-semibold tracking-tight text-[rgb(var(--foreground))]">
                        {layer.name}
                      </h3>
                      <span className="text-xs font-medium uppercase tracking-[0.15em] text-[rgb(var(--muted))]">
                        {layer.role}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[rgb(var(--muted))] leading-relaxed max-w-prose">
                    {layer.description}
                  </p>

                  <p className="text-xs font-mono text-[rgb(var(--muted))]">
                    Model ID:{" "}
                    <code className="text-[rgb(var(--foreground))] bg-[rgb(var(--border))]/[0.06] rounded px-1.5 py-0.5">
                      {layer.modelId}
                    </code>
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
