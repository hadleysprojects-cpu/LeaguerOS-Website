# LeaguerOS — Claude Project Context

> **Project:** LeaguerOS (Agent OS) — documentation and landing page website.
> **Stack:** Next.js 14 (App Router) + Tailwind CSS + TypeScript + Framer Motion.
> **Design:** Deep Navy Dashboard — instrument-grade cockpit with a dark blue canvas, structured panel layout, and gold/sky-blue accent system.

---

## 1. What We're Building

A single-page documentation/landing website for LeaguerOS — a locally-hosted, local-first AI Operating System that functions as a unified flight deck for orchestrating multi-agent workflows (Claude, OpenClaw, Hermes, local LLMs) alongside personal knowledge bases (Obsidian vaults).

The site documents the architecture, agent specifications, and operating philosophy of LeaguerOS. It is NOT the dashboard application itself.

### Core Architecture (4 Layers)

| Layer | Name | Role | Connection |
|-------|------|------|------------|
| Intelligence | **Claude** | Code gen, file reading, document analysis, planning | Direct API with MCP tool access |
| Execution | **OpenClaw** | Agent-to-agent communication, session routing, cross-agent tasks | Central router |
| Research | **Hermes** | Multi-step background workflows, web research, scheduled aggregation | OpenRouter (free/low-cost models like Nous Research) |
| Self/Memory | **Local Context** | Personalized knowledge base — indexes Obsidian vault `.md` files, injects context into agent prompts | Local filesystem sync |

### Page Layout

The page uses a **dashboard shell** — a fixed left sidebar + scrollable main content area — mirroring an instrument cockpit layout:

1. **Sidebar** — Fixed left nav with logo, section links, and status indicators
2. **Hero / Top Header** — Full-width tabbed header bar with primary CTA tabs
3. **Architecture** — 4-layer stack in a large main panel
4. **Agent Specifications** — 4 agent cards in a 2-column grid (main panel left, detail panel right)
5. **Philosophy** — 4 operating principles
6. **Footer** — Brand, links, copyright

---

## 2. Design System — "Deep Navy Dashboard"

### 2.1 Brand Soul

- **Archetype:** The Master Conductor / The Flight Deck
- **Aesthetic:** Deep Navy Dashboard — structured, instrument-grade, authoritative
- **Voice:** Calm, highly technical, deadpan, authoritative
- **Forbidden Words:** "Seamless," "unleash," "next-generation," "revolutionize," "empower," "magic"

### 2.2 Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `#0b1220` | Deep navy canvas — the root background |
| `--surface` | `#16223a` | Panel/card background — all cards and sidebars |
| `--surface-elevated` | `#1d2d4a` | Slightly lifted surface for hover states |
| `--border` | `#2a3a52` | Structural borders on panels and dividers |
| `--muted` | `#3a4a68` | Inactive items, placeholder text bars, secondary elements |
| `--foreground` | `#e8edf5` | Primary text — off-white on navy |
| `--foreground-secondary` | `#8ba0bb` | Secondary/caption text |
| `--accent-sky` | `#75BAF0` | Sky blue — active tabs, primary highlights, CTAs |
| `--accent-gold` | `#F0B400` | Gold — logo accent, headings, key labels |
| `--accent-green` | `#6FE7A0` | Mint green — status indicators, success states |
| `--accent-indigo` | `#6366F1` | Deep indigo — agent Claude identity |

**Agent Identity Colors:**
| Agent | Token | Hex |
|-------|-------|-----|
| Claude | `--agent-claude` | `#6366F1` |
| OpenClaw | `--agent-openclaw` | `#75BAF0` |
| Hermes | `--agent-hermes` | `#F0B400` |
| Memory | `--agent-memory` | `#6FE7A0` |

### 2.3 Typography

| Role | Family | Weight |
|------|--------|--------|
| Headings (H1–H3) | Plus Jakarta Sans / Geist | 600–700 |
| Body | Plus Jakarta Sans / Geist | 400–500 |
| Monospace / Labels | JetBrains Mono / Geist Mono | 400 |

**Scale:** Hero `clamp(3rem, 8vw, 5.5rem)`, H2 `text-2xl`, H3 `text-lg`, Body `text-sm`–`text-base`, Caption `text-xs`.

**Accent Gold (`#F0B400`) is used on the logo wordmark and primary section headings.**

**DO NOT USE:** Inter, Roboto, Arial, Open Sans, Helvetica.

### 2.4 Spacing

Multiples of 4px: 4, 8, 12, 16, 24, 32, 48, 64, 96px.

High negative-space ratio: minimum 24px (mobile) to 32px (desktop) internal padding in cards.

### 2.5 Layout Shell

The page uses a two-region shell:

```
┌──────────────┬──────────────────────────────────────────┐
│  Sidebar     │  Main Content Area                       │
│  220px fixed │  Scrollable — max-w-5xl centered         │
│  #16223a bg  │  #0b1220 bg                              │
│              │                                          │
│  Logo        │  ┌────────────────────────────────────┐  │
│  Nav Links   │  │  Tabbed Header Bar  (#16223a)      │  │
│  Indicators  │  │  [Active #75BAF0] [Inactive #3a4a68]│  │
│              │  └────────────────────────────────────┘  │
│              │                                          │
│              │  ┌──────────────┐  ┌──────────────────┐  │
│              │  │  Main Panel  │  │  Detail Panel    │  │
│              │  │  #16223a     │  │  #16223a         │  │
│              │  │  rx-18       │  │  rx-18           │  │
│              │  └──────────────┘  └──────────────────┘  │
└──────────────┴──────────────────────────────────────────┘
```

### 2.6 Cards & Surfaces

Every card uses the **Panel Card** pattern:
- Background: `#16223a` (dark blue-grey panel)
- Border: 1px solid `#2a3a52` (structural border)
- Border radius: `rounded-2xl` (18px — matches `rx="18"` in design reference)
- No glass morphism, no backdrop-blur, no drop shadows on static cards
- Hover state: background lifts to `#1d2d4a`, border to `#3a5070`

**Active / selected variant:**
- Background accent strip or left border: `#75BAF0`
- Subtle background tint: `rgba(117, 186, 240, 0.08)`

**Status indicator:**
- Circle dot, 12–16px, filled with agent identity color (e.g. `#6FE7A0` for online)
- No text label needed — color is the signal

### 2.7 Tabbed Header Bar

The top of the main content area uses a horizontal tab strip:
- Container background: `#16223a`, `rounded-2xl`, 1px `#2a3a52` border
- **Active tab:** background `#75BAF0`, text `#0b1220` (dark on light), `rounded-xl` inner
- **Inactive tabs:** background `#3a4a68`, text `#8ba0bb`, `rounded-xl` inner
- Tab height: 60px — generous tap target

### 2.8 Motion

- **Animate ONLY** `transform` + `opacity` (GPU-composited)
- **Scroll reveal:** `translate-y-6 opacity-0` → resolved over 600ms
- **Easing:** Custom cubic-bezier curves
- **Respect** `prefers-reduced-motion`

### 2.9 Icon System

**Lucide React** — consistent stroke width, 16px–20px standard.

---

## 3. Tech Stack

| Package | Purpose |
|---------|---------|
| `next` ^14.x (App Router) | Framework |
| `react` ^18.x | UI library |
| `typescript` ^5.x | Type safety |
| `tailwindcss` ^3.4.x | Utility CSS |
| `framer-motion` | Scroll animations |
| `lucide-react` | Icons |
| `clsx` + `tailwind-merge` | Class composition (`cn()`) |
| `class-variance-authority` | Variant management |

---

## 4. Project Structure

```
leagueros/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout — Sidebar shell + main content
│   │   ├── page.tsx                # Single-page scroll — all sections
│   │   └── globals.css             # Deep Navy Dashboard CSS tokens
│   ├── components/
│   │   ├── layout/
│   │   │   ├── sidebar.tsx         # Fixed left nav — logo + section links + indicators
│   │   │   └── shell.tsx           # Two-column page shell
│   │   ├── sections/
│   │   │   ├── hero-section.tsx
│   │   │   ├── architecture-section.tsx
│   │   │   ├── agents-section.tsx
│   │   │   ├── philosophy-section.tsx
│   │   │   └── footer-section.tsx
│   │   └── ui/
│   │       ├── panel-card.tsx       # Fundamental card building block — #16223a
│   │       ├── tab-strip.tsx        # Horizontal tab bar with active/inactive states
│   │       ├── status-dot.tsx       # Colored circle status indicator
│   │       ├── section-header.tsx   # Eyebrow + heading + description
│   │       ├── accent-divider.tsx   # Full-width 1px hairline
│   │       └── page-shell.tsx       # Max-width centered wrapper
│   └── lib/
│       └── utils.ts                # cn() utility, formatters
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 5. Coding Conventions

### 5.1 TypeScript
- Strict mode ON, no `any`, explicit prop interfaces, named exports only.

### 5.2 React / Next.js
- App Router only, Server Components by default, `"use client"` only when using hooks or browser APIs.

### 5.3 Tailwind / Styling
- Never use raw hex values in JSX — all colors via CSS custom properties.
- Use the `cn()` utility for all conditional classes.
- Follow 4px spacing multiples.

### 5.4 CSS Token Reference

```css
:root {
  --background: 11 18 32;              /* #0b1220 */
  --surface: 22 34 58;                 /* #16223a */
  --surface-elevated: 29 45 74;        /* #1d2d4a */
  --border: 42 58 82;                  /* #2a3a52 */
  --muted: 58 74 104;                  /* #3a4a68 */
  --foreground: 232 237 245;           /* #e8edf5 */
  --foreground-secondary: 139 160 187; /* #8ba0bb */
  --accent-sky: 117 186 240;           /* #75BAF0 */
  --accent-gold: 240 180 0;            /* #F0B400 */
  --accent-green: 111 231 160;         /* #6FE7A0 */
  --accent-indigo: 99 102 241;         /* #6366F1 */
}
```

### 5.5 Accessibility
- Visible focus rings, descriptive aria-labels, color never the sole indicator, 44×44px minimum touch targets, `prefers-reduced-motion` respected.

### 5.6 Git
- Branches: `feat/*`, `fix/*`, `chore/*`
- Commits: conventional commits

---

## 6. Build & Run

```bash
npm install
npm run dev      # Dev server (Turbopack)
npm run build    # Production build
npm run lint     # Lint
npx tsc --noEmit # Type check
```

---

## 7. Anti-Patterns

| ❌ Don't | ✅ Do |
|----------|------|
| Raw hex colors in JSX | CSS custom properties via `rgb(var(--x))` |
| Pure black `#000` background | Deep navy `#0b1220` canvas |
| Glass morphism, backdrop-blur | Solid `#16223a` panels + 1px `#2a3a52` border |
| `rounded-lg` (8px) sharp corners | `rounded-2xl` (18px) panel corners |
| `rounded-full` pills, button-in-button | `rounded-xl` (12px) inner tab corners |
| Radial gradient orbs in background | Flat deep navy `#0b1220` canvas |
| "Seamless," "unleash," "empower," "magic" | Technical, deadpan, authoritative language |
| Inter, Roboto, Arial, Helvetica | Plus Jakarta Sans / Geist |
| Emojis as structural icons | Lucide React vector icons |
| `h-screen` | `min-h-dvh` |
| Shadow-heavy cards | Panel borders only — 1px `#2a3a52` |
| Red/orange as UI accents | `#3a4a68` for inactive, `#6FE7A0` for success |

---

## 1. What We're Building

A single-page documentation/landing website for LeaguerOS — a locally-hosted, local-first AI Operating System that functions as a unified flight deck for orchestrating multi-agent workflows (Claude, OpenClaw, Hermes, local LLMs) alongside personal knowledge bases (Obsidian vaults).

The site documents the architecture, agent specifications, and operating philosophy of LeaguerOS. It is NOT the dashboard application itself.

### Core Architecture (4 Layers)

| Layer | Name | Role | Connection |
|-------|------|------|------------|
| Intelligence | **Claude** | Code gen, file reading, document analysis, planning | Direct API with MCP tool access |
| Execution | **OpenClaw** | Agent-to-agent communication, session routing, cross-agent tasks | Central router |
| Research | **Hermes** | Multi-step background workflows, web research, scheduled aggregation | OpenRouter (free/low-cost models like Nous Research) |
| Self/Memory | **Local Context** | Personalized knowledge base — indexes Obsidian vault `.md` files, injects context into agent prompts | Local filesystem sync |

### Page Sections

1. **Hero** — Full-width heading, definition, CTA
2. **Architecture** — 4-layer stack with technical descriptions
3. **Agent Specifications** — 4 agent cards with status, model IDs, tool counts
4. **Philosophy** — 4 operating principles (Local-First, Privacy, Data Gravity, Instrument-Grade)
5. **Footer** — Brand, links, copyright

---

## 2. Design System — "Industrial-Brutalist Clarity"

### 2.1 Brand Soul
- **Archetype:** The Master Conductor / The Flight Deck
- **Aesthetic:** Industrial-Brutalist Clarity + Minimalist Editorial Restraint
- **Voice:** Calm, highly technical, deadpan, authoritative
- **Forbidden Words:** "Seamless," "unleash," "next-generation," "revolutionize," "empower," "magic"

### 2.2 Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `0 0 0` (`#000000`) | Absolute OLED black canvas |
| `--foreground` | `234 234 234` (`#EAEAEA`) | Off-white primary text |
| `--surface` | `10 10 10` (`#0A0A0A`) | Deep Charcoal panels |
| `--surface-elevated` | `18 18 22` | Slightly lifted panels |
| `--border` | `34 34 34` (`#222222`) | Structural 1px borders |
| `--primary` | `79 70 229` (`#4F46E5`) | Deep Indigo — primary actions only |
| `--muted` | `161 161 170` (`#A1A1AA`) | Secondary text |
| `--ring` | `79 70 229` (`#4F46E5`) | Focus ring |

**Agent Identity Colors:**
| Agent | Color | Hex |
|-------|-------|-----|
| Claude | `--agent-claude` | `#6366F1` |
| OpenClaw | `--agent-openclaw` | `#8B5CF6` |
| Hermes | `--agent-hermes` | `#06B6D4` |
| Memory | `--agent-memory` | `#10B981` |

### 2.3 Typography

| Role | Family | Weight |
|------|--------|--------|
| Headings (H1–H3) | Plus Jakarta Sans / Geist | 600–700 |
| Body | Plus Jakarta Sans / Geist | 400–500 |
| Monospace | JetBrains Mono / Geist Mono | 400 |

**Scale:** Hero `clamp(3.5rem, 10vw, 7rem)`, H2 `text-2xl`, H3 `text-lg`, Body `text-sm`–`text-base`, Caption `text-xs`.

**DO NOT USE:** Inter, Roboto, Arial, Open Sans, Helvetica.

### 2.4 Spacing

Multiples of 4px: 4, 8, 12, 16, 24, 32, 48, 64, 96px.

High negative-space ratio: minimum 24px (mobile) to 32px (desktop) internal padding in cards.

### 2.5 Cards & Surfaces

Every card uses the **Structural Card** pattern:
- Solid `#0A0A0A` background (no glass morphism, no backdrop-blur)
- Single 1px `#222222` structural border
- Sharp `rounded-lg` (8px) corners
- No double-bezel, no nested shells, no inner highlights

### 2.6 Motion

- **Animate ONLY** `transform` + `opacity` (GPU-composited)
- **Scroll reveal:** `translate-y-6 opacity-0` → resolved over 600ms
- **Easing:** Custom cubic-bezier curves
- **Respect** `prefers-reduced-motion`

### 2.7 Icon System

**Lucide React** — consistent stroke width, 16px–20px standard.

---

## 3. Tech Stack

| Package | Purpose |
|---------|---------|
| `next` ^14.x (App Router) | Framework |
| `react` ^18.x | UI library |
| `typescript` ^5.x | Type safety |
| `tailwindcss` ^3.4.x | Utility CSS |
| `framer-motion` | Scroll animations |
| `lucide-react` | Icons |
| `clsx` + `tailwind-merge` | Class composition (`cn()`) |
| `class-variance-authority` | Variant management |

---

## 4. Project Structure

```
leagueros/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout — Header + main content
│   │   ├── page.tsx                # Single-page scroll — all 5 sections
│   │   └── globals.css             # Industrial-Brutalist CSS tokens
│   ├── components/
│   │   ├── layout/
│   │   │   └── header.tsx          # Fixed top nav — logo + GitHub CTA
│   │   ├── sections/
│   │   │   ├── hero-section.tsx
│   │   │   ├── architecture-section.tsx
│   │   │   ├── agents-section.tsx
│   │   │   ├── philosophy-section.tsx
│   │   │   └── footer-section.tsx
│   │   └── ui/
│   │       ├── structural-card.tsx  # Fundamental card building block
│   │       ├── section-header.tsx   # Eyebrow + heading + description
│   │       ├── accent-divider.tsx   # Full-width 1px hairline
│   │       └── page-shell.tsx       # Max-width centered wrapper
│   └── lib/
│       └── utils.ts                # cn() utility, formatters
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 5. Coding Conventions

### 5.1 TypeScript
- Strict mode ON, no `any`, explicit prop interfaces, named exports only.

### 5.2 React / Next.js
- App Router only, Server Components by default, `"use client"` only when using hooks or browser APIs.

### 5.3 Tailwind / Styling
- Never use raw hex values in JSX — all colors via CSS custom properties.
- Use the `cn()` utility for all conditional classes.
- Follow 4px spacing multiples.

### 5.4 Accessibility
- Visible focus rings, descriptive aria-labels, color never the sole indicator, 44×44px minimum touch targets, `prefers-reduced-motion` respected.

### 5.5 Git
- Branches: `feat/*`, `fix/*`, `chore/*`
- Commits: conventional commits

---

## 6. Build & Run

```bash
npm install
npm run dev      # Dev server (Turbopack)
npm run build    # Production build
npm run lint     # Lint
npx tsc --noEmit # Type check
```

---

## 7. Anti-Patterns

| ❌ Don't | ✅ Do |
|----------|------|
| Raw hex colors in JSX | CSS custom properties via `rgb(var(--x))` |
| Glass morphism, backdrop-blur cards | Solid `#0A0A0A` + 1px `#222222` border |
| `rounded-full` pills, button-in-button | `rounded-lg` (8px) sharp corners |
| Radial gradient orbs in background | Solid `#000000` OLED black canvas |
| "Seamless," "unleash," "empower," "magic" | Technical, deadpan, authoritative language |
| Inter, Roboto, Arial, Helvetica | Plus Jakarta Sans / Geist |
| Emojis as structural icons | Lucide React vector icons |
| `h-screen` | `min-h-dvh` |
