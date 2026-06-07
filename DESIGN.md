# Design System — Warm Editorial Luxe

This project uses a warm, editorial "design magazine" visual system. Interfaces should feel like a refined high-end publication: elegant, typographically-driven, and precise — with copper accents and olive undertones.

---

## Stack

- **Framework:** Next.js App Router + React + TypeScript
- **Styling:** Tailwind CSS v4 via `@theme inline` in `app/globals.css`
- **Components:** shadcn-style primitives in `components/ui` (base-nova)
- **Icons:** Lucide React
- **Fonts:** Outfit for UI, Playfair Display for display headings, JetBrains Mono for technical labels/code
- **Dark mode:** `next-themes`, class-based, dark default
- **Utilities:** `cn()` from `@/lib/utils`

---

## Visual Direction

The app is an editorial-quality AI planning desk — think *Aperture Magazine* meets a design studio's digital portfolio.

- Use warm charcoal backgrounds (dark) or cream paper (light), with copper/terracotta primary accents and deep olive secondary tones.
- Let typography lead: generous headings set in Playfair Display, clean body text in Outfit.
- Use refined, minimal surfaces: translucent panels with thin borders, subtle shadows, and micro-interactions on hover.
- Decorative details: thin editorial rules with accent dots, staggered entrance animations, and a subtle fixed radial glow.
- Avoid generic purple gradients, flat gray panels, or default SaaS dashboard aesthetics.

---

## Tokens

All semantic tokens live in `app/globals.css` and are bridged to Tailwind with `@theme inline`.

| Token | Light (Cream) | Dark (Charcoal) | Usage |
| --- | --- | --- | --- |
| `background` | `oklch(0.935 0.012 70)` | `oklch(0.125 0.012 45)` | Page canvas |
| `foreground` | `oklch(0.18 0.015 45)` | `oklch(0.9 0.015 70)` | Primary text |
| `card` | `oklch(0.98 0.008 70 / 90%)` | `oklch(0.17 0.014 45 / 85%)` | Translucent panels |
| `primary` | `oklch(0.55 0.14 55)` | `oklch(0.7 0.12 60)` | Copper/terracotta actions |
| `accent` | `oklch(0.6 0.09 160)` | `oklch(0.6 0.07 160)` | Olive/sage highlights |
| `secondary` | `oklch(0.5 0.08 160)` | `oklch(0.45 0.06 160)` | Secondary surfaces |
| `muted` | `oklch(0.9 0.01 70 / 60%)` | `oklch(0.2 0.01 45 / 60%)` | Subtle surfaces |
| `muted-foreground` | `oklch(0.5 0.02 70)` | `oklch(0.65 0.02 70)` | Supporting copy |
| `border` | `oklch(0.25 0.02 45 / 14%)` | `oklch(0.98 0.01 70 / 10%)` | Panel and input borders |
| `ring` | `oklch(0.55 0.14 55)` | `oklch(0.7 0.12 60)` | Focus rings |
| `destructive` | `oklch(0.55 0.2 30)` | `oklch(0.6 0.18 30)` | Delete/error actions |

Chart colors use copper, olive, violet, coral, and green variants from `chart-1` through `chart-5`.

---

## Typography

| Token | Font | Usage |
| --- | --- | --- |
| `--font-body` | Outfit | Body text, controls, forms |
| `--font-display-family` | Playfair Display | Hero headings, card titles, empty states |
| `--font-code` | JetBrains Mono | Model names, labels, code blocks, technical metadata |

Guidelines:

- Hero headings use `font-display`, very tight tracking, and large scale (`text-5xl` to `text-7xl`).
- Card titles use `font-display text-lg font-bold tracking-tight`.
- Technical eyebrows use `.micro-label`: mono, uppercase, wide tracking.
- Body copy uses Outfit, clean and readable with `leading-relaxed` or `leading-7`.

---

## Core Utilities

Defined in `app/globals.css`:

- `.planner-bg`: warm charcoal/cream base with layered copper, olive, violet fixed radial glow.
- `.glass-panel`: translucent hero/header panel with subtle border and shadow.
- `.paper-card`: default card treatment with translucent surface and refined shadow; lifts on hover.
- `.blueprint-surface`: compact surface with subtle grid texture and rounded corners.
- `.command-strip`: copper-to-olive gradient strip for command moments.
- `.micro-label`: technical uppercase label style (mono, small, wide tracking).
- `.editorial-rule`: thin full-width rule with transparent-to-border gradient.
- `.accent-dot`: small circular primary-colored accent (used with editorial-rule).
- `.animate-fade-up`: staggered fade + translateY entrance animation.
- `.animate-scale-in`: subtle scale entrance animation.
- `.delay-100` through `.delay-500`: staggered animation delays for sequential reveals.

---

## Components

### Cards

Cards are rounded (`.rounded-xl`), translucent, and refined.

Use:
```tsx
<Card className="paper-card overflow-hidden rounded-xl">
```

The card header uses a thin bottom border (`border-b border-border/40`). Nested item cards use `bg-background/30`, borders, and inner shadow on hover.

### Buttons

Primary buttons use `.command-strip` gradient, with rounded corners and bold type. Outline buttons are translucent and subtle. Icon buttons fade in on hover via `opacity-0 group-hover:opacity-100`.

### Inputs

Inputs and textareas use rounded-lg, transparent backgrounds, thin borders, and copper focus rings. They should feel embedded in the editorial surface.

### Badges

Badges are mono, uppercase, wide-tracked pills with zero-padded numbering (e.g. `01`, `02`). Used for ordered list items.

### Graphs

Graph containers use `.blueprint-surface` with a subtle grid overlay. React Flow nodes look like mini glass cards with copper accent strokes and compact mono field lists.

---

## Layout

Use a centered editorial column:

```tsx
<main className="planner-bg min-h-screen flex-1">
  <div className="container mx-auto max-w-[1500px] px-4 py-12 lg:py-20 relative z-10">
```

The hero section is centered and spacious (`max-w-3xl`), with a decorative rule+dot divider between heading and description. The results section uses a narrower `max-w-3xl` editorial column with staggered section animations.

---

## Animations

- Page/hero entrance: `.animate-fade-up` on initial load.
- Section reveals: `.animate-fade-up` with `.delay-100` through `.delay-500` classes for staggered card appearance.
- Card hover: `.paper-card:hover` lifts shadow slightly.
- Focus: `focus-visible:ring-ring/50 focus-visible:ring-2`.
- Disabled: `disabled:pointer-events-none disabled:opacity-50`.
- Edit buttons: fade in on row hover via `opacity-0 group-hover:opacity-100`.
- Reduced motion: all animations disabled when `prefers-reduced-motion: reduce`.

Keep motion purposeful and editorial — content-driven reveals that guide the eye down the page.

---

## Accessibility

- Preserve visible focus rings on all interactive controls.
- Keep text contrast high on translucent panels.
- Provide text representations for graphs and generated data.
- Controls must remain usable on mobile, especially add/remove/edit actions.
- All animations respect `prefers-reduced-motion`.
