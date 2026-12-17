# DESIGN.md — Tantriks AI Solutions

Design system derived from the **Ink Orbit** SaaS template (monochrome, editorial, technical).
This file is the source of truth. `src/index.css` implements these tokens; components consume them
through CSS variables (`var(--ink)`, `var(--surface)`, …) and Tailwind utilities.

## 1. Principles

1. **Monochrome first.** Greys only. Contrast and typography carry the hierarchy, not hue. The only
   color permitted is functional (status green, danger red, warning amber).
2. **Paper on a hatched page.** Content sits on white "panels" over a page covered in a fine 135°
   hatch. Panels are framed by thin hairlines and small corner brackets.
3. **Editorial serif + technical sans/mono.** Large condensed serif headlines, quiet sans body,
   monospace for labels, metadata, numbers and "system" captions.
4. **Square and precise.** 2px corner radius on controls and panels. No pills on buttons, no soft
   blobs, no glows, no gradients. Circles are reserved for avatars and status dots.
5. **Restrained motion.** Short rise/fade/blur-in reveals, cubic-bezier(.2,.8,.2,1). Always honor
   `prefers-reduced-motion`.

## 2. Color tokens

Mapped onto the existing variable names so every component updates automatically.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` (page) | `#EFEFEF` | `#0B0B0B` | Page background (under the hatch) |
| `--bg-alt` | `#E9E9E9` | `#1D1D1D` | Grey bands (hero band, alt sections) |
| `--surface` | `#FBFBFB` | `#121212` | Panels / paper |
| `--surface-elevated` | `#FFFFFF` | `#1E1E1E` | Raised cards, popovers, inputs |
| `--surface-subtle` | `#F4F4F4` | `#181818` | Inset cards, skeletons |
| `--ink` | `#151515` | `#EEEEEE` | Headlines, primary text |
| `--ink-secondary` | `#3D3D3D` | `#C9C9C9` | Body text |
| `--ink-muted` | `#7B7B7B` | `#8D8D8D` | Captions, muted headline words |
| `--faint` | `#A8A8A8` | `#5D5D5D` | Mono labels, hints |
| `--accent` | `#111111` | `#EEEEEE` | Primary button fill, focus ring, selection |
| `--accent-hover` | `#2B2B2B` | `#FFFFFF` | Primary hover |
| `--accent-ink` | `#FFFFFF` | `#111111` | Text on accent |
| `--accent-soft` | `rgba(0,0,0,.06)` | `rgba(255,255,255,.08)` | Tinted chips, hover fills |
| `--border` | `#E2E2E2` | `#262626` | Hairlines |
| `--border-strong` | `#CFCFCF` | `#363636` | Emphasised borders, inputs |
| `--bracket` | `#C9C9C9` | `#444444` | Corner brackets |
| `--hatch` | `rgba(0,0,0,.06)` | `rgba(255,255,255,.05)` | Page hatch lines |
| `--inv` / `--inv-ink` | `#161616` / `#F5F5F5` | `#EFEFEF` / `#121212` | Inverted CTA band |
| `--live` | `#22C55E` | `#22C55E` | Status dot only |

Functional: danger `#991B1B` / `#FCA5A5`, warning `#92400E` / `#FCD34D` (unchanged).

## 3. Typography

| Role | Family | Notes |
|---|---|---|
| Display / headings | **Newsreader** (serif), fallback Iowan Old Style, Palatino, Georgia | Weight 400–500, `letter-spacing: -0.02em`, tight leading (1.05–1.1). Use italic or `--ink-muted` color for the accent word. |
| Body / UI | **Manrope**, fallback Inter, system sans | 15px base, 1.5 line height. Buttons 13.5px / 500. |
| Labels / data | **JetBrains Mono** | 10–11.5px, `letter-spacing: .04–.06em`, uppercase for eyebrow tags. |

Headline scale: h1 `clamp(2.5rem, 6vw, 4.5rem)`, h2 `clamp(2rem, 4vw, 3.25rem)`, h3 `1.25–1.75rem`.
Headings are regular weight, not bold; the serif supplies the character.

## 4. Surface & layout

- **Page:** `--bg` + `repeating-linear-gradient(135deg, var(--hatch) 0 1px, transparent 1px 10px)`.
- **Panel:** `--surface`, `1px solid --border`, `--shadow` (`0 1px 2px rgba(0,0,0,.05), 0 8px 24px -12px rgba(0,0,0,.12)`), radius 2px.
- **Corner brackets:** 10px L-shaped marks in `--bracket` at panel corners (`.bracket` utility).
- **Band:** full-width `--bg-alt` strip behind hero copy.
- **Inverted band:** `--inv` background / `--inv-ink` text for the final CTA.
- **Container:** max width 1180px, page padding `clamp(10px, 2.4vw, 28px)`.
- **Radius scale:** controls/panels 2px, large containers 4px, `rounded-full` only for avatars/dots.

## 5. Components

- **Buttons.** Square (2px). Primary = `--accent` fill, `--accent-ink` text. Secondary = transparent,
  1px `--border-strong`, hover `--accent-soft`. Hover lifts 1px (`translateY(-1px)`).
- **Eyebrow tag.** Mono, 11px, uppercase, tracking .06em, `--faint`, optionally prefixed by a 1px rule.
- **Inputs.** 44px high, 2px radius, 1px `--border-strong`, focus ring 2px `--accent`.
- **Cards.** Panel style above; hover darkens border to `--border-strong`. No colored icon tiles —
  icons are monochrome in a 1px-bordered square.
- **Nav.** Sticky, frosted (`backdrop-blur`), `--surface` at 80% opacity, hairline bottom border.
- **Status dot.** 7px green dot with ping animation (footer / "live" indicators).
- **Scrollbar.** Thin, square thumb in `--border-strong`.

## 6. Motion

- Easing `cubic-bezier(.2,.8,.2,1)`; durations 200–450ms.
- Keyframes: `rise` (14px up + fade), `blur-in`, `ping`, `marquee`.
- Reduced motion: collapse durations, disable shimmer/marquee.
- **Engine:** GSAP + ScrollTrigger (`src/lib/gsap.ts`, `useGSAP` with a `scope`) for scroll-driven and looping
  motion; `motion/react` for UI state (menus, accordions, dialogs). Wrap GSAP work in
  `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`.
- **Product cards:** one staggered clip-path reveal per grid (`ScrollTrigger.batch`), a looping diagram per card
  that only plays while on screen, and a pointer tilt + spotlight on fine pointers.
- **Solutions:** the sample-call transcript replays line by line when the industry changes.

## 7. Do / Don't

- Do keep text grey-on-white with strong contrast (≥ 4.5:1 for body).
- Do pair a serif headline with a mono eyebrow above it.
- Don't introduce brand colors, gradients, glows, drop-shadows with color, or pill buttons.
- Don't bold the serif headlines.

## 8. Brand assets

- Logo: gold/silver mark (`src/assets/tantriks-ai-mark.svg`, also `public/favicon.svg`) plus the calligraphic
  wordmark (`src/assets/tantriks-ai-wordmark.svg`), rendered together by `BrandLogo`.
- The mark keeps its gold and silver in both themes; the wordmark is a CSS mask filled with `--ink`.
- These are the only chromatic elements on the page.

## 9. Navigation and page structure

The header is the same compact bar on every screen size: logo on the left; search, theme switch and a menu
button on the right. Nothing else sits in the bar, to keep it uncluttered. Menu categories live in
`src/lib/navigation.ts`, and the landing page sections appear in the same order:

| Nav category | Section id | Contents |
|---|---|---|
| Explore | `#explore` | Hero, why a custom build (`#about`) |
| Products | `#products` | Six animated product cards, then the live demo (`#product`, `#demo`) |
| Solutions | `#solutions` | Industry tabs with a sample call |
| (Learn) | `#pathway` | The 21-day pathway |
| Pricing | `#pricing` | Demo access, pilot build, full deployment (quoted, no list prices) |
| Partners | `#partners` | Integrations and n8n ecosystem |
| More | `#more` | Why Tantriks, FAQ (`#faq`) |
| Contact sales | `#contact` | Final call to action |

- The menu button opens a full-width panel. Large screens show all six categories as columns with icon links;
  small screens show one accordion per category.
- The panel's footer holds Learn, Support, Contact sales and the **Get started** button.
- Search opens from the icon or Cmd/Ctrl+K.
