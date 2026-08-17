# LeaguerOS — Implementation Plan

> **Detailed architecture, component hierarchy, data flow, and implementation phases for the LeaguerOS documentation/landing page website.**

---

## 1. Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    BROWSER (Next.js SPA)                          │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │  Header (fixed top)                                       │    │
│  │  Logo + GitHub CTA                                         │    │
│  └──────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │  Single Page (scrollable sections)                        │    │
│  │  ┌─────────────────────────────────────────────────────┐ │    │
│  │  │  Hero        — heading, definition, CTAs             │ │    │
│  │  │  Architecture — 4-layer stack with technical specs   │ │    │
│  │  │  Agents       — 4 specification cards in 2×2 grid    │ │    │
│  │  │  Philosophy   — 4 operating principles               │ │    │
│  │  │  Footer       — brand, links, copyright              │ │    │
│  │  └─────────────────────────────────────────────────────┘ │    │
│  └──────────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────────┘
```

### Key Architectural Decisions

| Decision | Rationale |
|----------|-----------|
| **Single page, no router** | Documentation/landing page needs simple scroll, not SPA routing |
| **Server Components by default** | Static content, no real-time data. Only Header needs `"use client"` |
| **No state management** | All data is static — defined as constants in section components |
| **No API layer** | No real-time agent connectivity. Agent statuses are illustrative |
| **No backend server** | Pure static site. Can be deployed to any static host |

---

## 2. Component Hierarchy

```
<RootLayout>
  <Header />                    // "use client" — fixed top bar
  <main>
    <Home>                      // Server Component — page.tsx
      <HeroSection />
      <ArchitectureSection />
      <AgentsSection />
      <PhilosophySection />
      <FooterSection />
    </Home>
  </main>
</RootLayout>
```

### Component Details

#### Layout Components

**Header** (`src/components/layout/header.tsx`) — Client component
- Fixed top, full width, OLED black with subtle backdrop-blur
- Logo: "L" monogram in Deep Indigo square + "LeaguerOS" text + "Documentation" label
- CTA: GitHub link with icon, bordered button
- Hover: button fills Deep Indigo, text goes white

#### UI Primitives

**StructuralCard** — The fundamental building block
- Solid `#0A0A0A` surface, 1px `#222222` structural border
- `rounded-lg` (8px), 24px padding (32px on desktop)
- Accepts `className` for agent-colored left-border accents

**SectionHeader** — Eyebrow + heading + description
- Eyebrow: inline text, `text-xs`, uppercase, `tracking-[0.2em]`, muted color
- Heading: `text-2xl`, semibold, tight tracking
- Description: `text-sm`, muted, max-width prose

**AccentDivider** — Full-width horizontal rule
- 1px hairline, `border` color at 8% opacity

**PageShell** — Max-width wrapper
- `max-w-[1440px]`, `mx-auto`, `px-6`

#### Section Components

**HeroSection** — Full viewport height
- Lead-in label: "Locally-Hosted AI Operating System"
- `clamp()` heading: "LeaguerOS" with primary-colored "OS"
- Definition paragraph, 3 operating principle tags, 2 CTAs

**ArchitectureSection** — Layer stack
- 4 StructuralCards, each with agent-colored left border accent
- Each card: agent initial badge, name, role label, description, model ID

**AgentsSection** — Specification grid
- 2×2 grid (desktop), single column (mobile)
- Each card: agent identity, status badge, description, model ID + tool count

**PhilosophySection** — Numbered principles
- 4 StructuralCards, each with numbered indicator
- Number badge in Deep Indigo/10 background

**FooterSection** — Site footer
- Top accent divider, brand + links + copyright row

---

## 3. Data Strategy

All content is static — defined as typed constants within each section component file. No API calls, no IndexedDB, no state management.

### Data Shapes

```typescript
// Architecture layers
interface Layer {
  id: string
  name: string
  role: string
  description: string
  modelId: string
  agentColor: string
  accentClass: string
}

// Agent specifications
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

// Philosophy principles
interface Principle {
  number: string
  heading: string
  body: string
}
```

---

## 4. CSS Token System

All design tokens defined in `src/app/globals.css` as CSS custom properties. Values store space-separated RGB numbers for Tailwind's `<alpha-value>` compatibility.

Key tokens:
- `--background: 0 0 0` — OLED black
- `--foreground: 234 234 234` — Off-white text
- `--primary: 79 70 229` — Deep Indigo
- `--surface: 10 10 10` — Deep Charcoal panels
- `--border: 34 34 34` — Structural borders

Custom utility classes:
- `.structural-card` — Solid surface + 1px border + padding
- `.accent-divider` — Full-width hairline
- `.section-eyebrow` — Inline uppercase label
- `.agent-accent-{agent}` — Colored left-border accents

---

## 5. Responsive Behavior

| Breakpoint | Layout |
|-----------|--------|
| Mobile (<768px) | Single column, stacked sections, full-width cards |
| Tablet (768–1023px) | Some 2-column grids, larger padding |
| Desktop (≥1024px) | 2×2 agent grid, horizontal principle layouts, max-width 1440px |

- Hero heading scales via `clamp(3.5rem, 10vw, 7rem)`
- Card padding increases from 24px (mobile) to 32px (desktop)
- Header remains fixed with appropriate padding

---

## 6. Content Guidelines

**Voice:** Calm, highly technical, deadpan, authoritative. The Master Conductor. The Flight Deck.

**Forbidden words:** "seamless," "unleash," "next-generation," "revolutionize," "empower," "magic."

**Rules:**
- Sentence length: 8–18 words for body, 3–6 for headings
- Every technical term defined on first use
- No marketing-speak. No emojis. No exclamation points.
- Treat AI as heavy machinery requiring an expert operator
- Numbers and model IDs in monospace font
- Stats presented inline, not in decorative cards

---

## 7. Implementation Phases (Completed)

### Phase 1 — Clear & Scaffold ✓
- Deleted all dashboard-related components and directories
- Rewrote CSS token system (Industrial-Brutalist)
- Updated Tailwind config, package.json metadata

### Phase 2 — Core Components ✓
- Created Header, 4 UI primitives, 5 section components
- Root layout minimalized (no sidebar, no glass, no gradients)
- Home page renders all sections in sequence

### Phase 3 — Content & Polish
- Review all copy for voice consistency
- Responsive testing across breakpoints
- Accessibility audit (focus rings, aria labels, color contrast)
- Motion: scroll-reveal animations via Framer Motion

---

## 8. Verification

```bash
npm run dev      # Dev server at localhost:3000
npm run build    # Production build
npx tsc --noEmit # TypeScript type check
```

**Visual checks:**
- Absolute black `#000000` background — no gradient orbs
- Structural cards: solid `#0A0A0A` with 1px `#222222` borders
- Deep Indigo `#4F46E5` only on primary actions (hero CTA, header logo)
- Agent identity colors used for left-border accents and initial badges
- Off-white `#EAEAEA` text, no pure white
- No `rounded-full` elements anywhere
- All 5 sections visible in sequence on scroll
