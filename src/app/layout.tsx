import type { Metadata, Viewport } from "next"
import { Header } from "@/components/layout/header"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "LeaguerOS — Documentation",
    template: "%s — LeaguerOS",
  },
  description:
    "A locally-hosted AI Operating System. Local-first. Zero cloud. Technical documentation and agent specifications for the multi-agent orchestration platform.",
  keywords: [
    "AI",
    "operating system",
    "documentation",
    "agents",
    "Claude",
    "local-first",
    "multi-agent",
    "orchestration",
  ],
  authors: [{ name: "LeaguerOS" }],
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Google Fonts: Plus Jakarta Sans + JetBrains Mono */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-dvh bg-[rgb(var(--background))] text-[rgb(var(--foreground))] antialiased">
        <Header />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  )
}
