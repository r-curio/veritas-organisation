# Veritas Organisation — Landing Page

A premium, animated landing page for **Veritas Organisation Pte. Ltd.**, Singapore's
results-based sales engine for service businesses across energy, utilities,
telecommunications and facilities management.

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** with a shadcn-style design-token system
- shadcn-style components (`Button`, `Badge`, `Card`, `Accordion`) on Radix primitives
- **GSAP** + **ScrollTrigger** — choreographed load-in, parallax, scroll reveals, counters, magnetic CTAs
- **Lenis** — premium smooth scrolling, synced to ScrollTrigger
- `next/font` — Fraunces (display serif), Hanken Grotesk (body), JetBrains Mono (labels)

## Design direction — "Measured Truth"

_Veritas_ means **truth**, and the company's first pillar is "Truth Above All" with a
results-based promise (pay only for what we prove). The page is a clean white editorial
canvas keyed to the Veritas logo — its **blue → violet → magenta gradient** carries the
accent words, the mark, buttons and the hero chart — over a ruler/gauge tick motif, so
everything reads as *measured*.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm run start    # serve the production build
```

## Project structure

```
app/
  layout.tsx        # fonts, metadata, root shell
  page.tsx          # the landing page + all GSAP/Lenis orchestration
  globals.css       # design tokens, base styles, utilities
components/
  ui/               # shadcn-style primitives (button, badge, card, accordion)
  landing/          # logo, header, footer, hero visual, marquee
lib/utils.ts        # cn() class-merge helper
tailwind.config.ts  # theme tokens + animations
```

## Accessibility & resilience

- Full `prefers-reduced-motion` support (animations collapse to instant reveals).
- A `<noscript>` guard ensures all content shows even with JavaScript disabled.
- Semantic landmarks, `aria-label`s, and keyboard-focusable controls throughout.

## Notes

- Contact CTAs link to the published phone number: **+65 8922 0932**.
- All copy uses only verified company-provided facts (Singapore spelling throughout).
