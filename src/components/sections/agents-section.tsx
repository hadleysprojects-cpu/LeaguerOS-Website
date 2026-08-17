import { SectionHeader } from "@/components/ui/section-header"
import { StructuralCard } from "@/components/ui/structural-card"
import { AccentDivider } from "@/components/ui/accent-divider"

/* ==========================================================================
   Agent Specification Data
   ========================================================================== */

interface AgentSpec {
  id: string
  name: string
  layer: string
  status: "online" | "busy" | "offline"
  description: string
  modelId: string
  toolCount: number
  agentColor: string
  accentClass: string
}

const agents: AgentSpec[] = [
  {
    id: "claude",
    name: "Claude",
    layer: "Intelligence Layer",
    status: "online",
    description:
      "Primary reasoning engine. Handles code generation, file reading, structured planning, and tool use. Direct Anthropic API integration with full MCP tool access across 18 registered tools.",
    modelId: "claude-sonnet-4-6",
    toolCount: 18,
    agentColor: "rgb(var(--agent-claude))",
    accentClass: "agent-accent-claude",
  },
  {
    id: "openclaw",
    name: "OpenClaw",
    layer: "Execution Layer",
    status: "busy",
    description:
      "Session router and agent dispatcher. Manages cross-agent handoffs, capability-based routing decisions, and concurrent session orchestration across all connected agents.",
    modelId: "openclaw-v2",
    toolCount: 8,
    agentColor: "rgb(var(--agent-openclaw))",
    accentClass: "agent-accent-openclaw",
  },
  {
    id: "hermes",
    name: "Hermes",
    layer: "Research Layer",
    status: "online",
    description:
      "Asynchronous research engine. Executes multi-step web research workflows, aggregates results, and returns structured findings. Operates on cost-efficient models via OpenRouter for background tasks.",
    modelId: "nous-research/hermes-3",
    toolCount: 12,
    agentColor: "rgb(var(--agent-hermes))",
    accentClass: "agent-accent-hermes",
  },
  {
    id: "memory",
    name: "Memory",
    layer: "Self Layer",
    status: "offline",
    description:
      "Personal knowledge base indexer. Reads the Obsidian vault filesystem, parses frontmatter and sections, extracts tags, and injects relevant context into agent system prompts before each request.",
    modelId: "local-context-v1",
    toolCount: 0,
    agentColor: "rgb(var(--agent-memory))",
    accentClass: "agent-accent-memory",
  },
]

/* ==========================================================================
   Status Indicator
   ========================================================================== */

function StatusBadge({ status }: { status: AgentSpec["status"] }) {
  const colors: Record<AgentSpec["status"], string> = {
    online: "rgb(var(--accent-emerald))",
    busy: "rgb(var(--accent-amber))",
    offline: "rgb(var(--muted))",
  }

  const labels: Record<AgentSpec["status"], string> = {
    online: "Online",
    busy: "Busy",
    offline: "Offline",
  }

  return (
    <span
      className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.15em]"
      style={{ color: colors[status] }}
    >
      <span
        className="inline-block h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: colors[status] }}
        aria-hidden="true"
      />
      {labels[status]}
    </span>
  )
}

export function AgentsSection() {
  return (
    <section id="agents" className="relative py-24" aria-label="Agent Specifications">
      <div className="mx-auto w-full max-w-[1440px] px-6">
        <SectionHeader
          eyebrow="Specifications"
          heading="Agent Specifications"
          description="Each agent is a discrete system with its own runtime, model, and toolset. No shared state. No cascading failures."
        />

        <AccentDivider className="mt-8 mb-12" />

        {/* 2x2 grid on desktop, single column on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {agents.map((agent) => (
            <StructuralCard key={agent.id} className={agent.accentClass}>
              <div className="flex flex-col gap-4">
                {/* Agent identity row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white font-bold text-sm"
                      style={{ backgroundColor: agent.agentColor }}
                      aria-hidden="true"
                    >
                      {agent.name[0]}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold tracking-tight text-[rgb(var(--foreground))]">
                        {agent.name}
                      </h3>
                      <p className="text-[11px] text-[rgb(var(--muted))] uppercase tracking-[0.1em]">
                        {agent.layer}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={agent.status} />
                </div>

                {/* Description */}
                <p className="text-sm text-[rgb(var(--muted))] leading-relaxed">
                  {agent.description}
                </p>

                {/* Specs row */}
                <div className="flex items-center gap-6 text-xs font-mono text-[rgb(var(--muted))]">
                  <span>
                    Model:{" "}
                    <code className="text-[rgb(var(--foreground))] bg-[rgb(var(--border))]/[0.06] rounded px-1.5 py-0.5">
                      {agent.modelId}
                    </code>
                  </span>
                  <span>
                    Tools:{" "}
                    <code className="text-[rgb(var(--foreground))] tabular-nums">
                      {agent.toolCount}
                    </code>
                  </span>
                </div>
              </div>
            </StructuralCard>
          ))}
        </div>
      </div>
    </section>
  )
}
