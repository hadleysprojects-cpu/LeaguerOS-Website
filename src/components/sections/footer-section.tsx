import Link from "next/link"
import { Github } from "lucide-react"
import { AccentDivider } from "@/components/ui/accent-divider"

export function FooterSection() {
  return (
    <footer id="footer" className="relative mt-24" aria-label="Footer">
      <div className="mx-auto w-full max-w-[1440px] px-6">
        <AccentDivider />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-10">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-[rgb(var(--primary))]"
              aria-hidden="true"
            >
              <span className="text-xs font-bold text-white">L</span>
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight text-[rgb(var(--foreground))]">
                LeaguerOS
              </p>
              <p className="text-[11px] text-[rgb(var(--muted))] font-mono tabular-nums">
                v0.1.0
              </p>
            </div>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6" aria-label="Footer navigation">
            <Link
              href="/"
              className="text-sm text-[rgb(var(--muted))] hover:text-[rgb(var(--foreground))] transition-colors duration-200"
            >
              Home
            </Link>
            <span className="text-[rgb(var(--border))]" aria-hidden="true">
              |
            </span>
            <a
              href="https://github.com/leagueros"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-[rgb(var(--muted))] hover:text-[rgb(var(--foreground))] transition-colors duration-200"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
          </nav>

          {/* Copyright */}
          <p className="text-xs text-[rgb(var(--muted))]">
            &copy; {new Date().getFullYear()} LeaguerOS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
