import Link from "next/link"
import { ArrowRight, Github } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-dvh flex-col items-center justify-center pb-24 pt-32"
      aria-label="Hero"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 text-center">
        {/* Lead-in label */}
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[rgb(var(--muted))] mb-6">
          Locally-Hosted AI Operating System
        </p>

        {/* Primary heading */}
        <h1
          className="text-[clamp(3.5rem,10vw,7rem)] font-black uppercase tracking-[-0.03em] leading-[0.88] text-balance text-[rgb(var(--foreground))]"
          style={{ wordBreak: "break-word" }}
        >
          Leaguer<span className="text-[rgb(var(--primary))]">OS</span>
        </h1>

        {/* Definition */}
        <p className="mt-8 max-w-[640px] mx-auto text-lg leading-relaxed text-[rgb(var(--foreground))]/80 text-balance">
          A unified flight deck for orchestrating disconnected AI agents.
          Claude, OpenClaw, Hermes, and your personal knowledge base —
          operated from a single browser interface.
        </p>

        {/* Operating principles */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[rgb(var(--muted))]">
          <span>Local-first.</span>
          <span aria-hidden="true" className="text-[rgb(var(--border))]">|</span>
          <span>Zero cloud.</span>
          <span aria-hidden="true" className="text-[rgb(var(--border))]">|</span>
          <span>No telemetry.</span>
          <span aria-hidden="true" className="text-[rgb(var(--border))]">|</span>
          <span>Your machine, your data.</span>
        </div>

        {/* CTA */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://github.com/leagueros"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[rgb(var(--primary))] px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ring))] focus-visible:ring-offset-2 focus-visible:ring-offset-[rgb(var(--background))] active:scale-[0.98]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            View on GitHub
          </a>
          <Link
            href="#architecture"
            className="inline-flex items-center gap-2 rounded-lg border border-[rgb(var(--border))]/[0.08] bg-[rgb(var(--surface))] px-6 py-3 text-sm font-medium text-[rgb(var(--foreground))] transition-all duration-200 hover:border-[rgb(var(--border))]/[0.15] hover:bg-[rgb(var(--surface-elevated))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ring))] focus-visible:ring-offset-2 focus-visible:ring-offset-[rgb(var(--background))]"
          >
            Read the docs
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
