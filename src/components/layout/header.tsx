"use client"

import Link from "next/link"
import { Github } from "lucide-react"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-[rgb(var(--background))]/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ring))] focus-visible:ring-offset-2 focus-visible:ring-offset-[rgb(var(--background))] rounded-lg"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgb(var(--primary))]">
            <span className="text-sm font-bold text-white">L</span>
          </div>
          <div>
            <span className="text-base font-semibold tracking-tight">
              LeaguerOS
            </span>
            <span className="ml-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
              Documentation
            </span>
          </div>
        </Link>

        {/* CTA: GitHub */}
        <a
          href="https://github.com/leagueros"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-[rgb(var(--border))]/[0.08] bg-[rgb(var(--surface))] px-4 py-2 text-sm font-medium text-[rgb(var(--foreground))] transition-colors duration-200 hover:bg-[rgb(var(--primary))] hover:text-white hover:border-[rgb(var(--primary))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ring))] focus-visible:ring-offset-2 focus-visible:ring-offset-[rgb(var(--background))]"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          <span>GitHub</span>
        </a>
      </div>
    </header>
  )
}
