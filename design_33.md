# design_33.md — "Clair Obscur" direction for Tantriks AI

A proposed design system for the Tantriks website, inspired by the art direction of
**Clair Obscur: Expedition 33** (Sandfall Interactive, 2025, winner of Best Art Direction at The Game Awards 2025).

> Status: **draft for approval.** Nothing on the site changes until this is confirmed.
> If approved, this file replaces `DESIGN.md` (Ink Orbit) as the source of truth.

---

## 1. What the game's look is made of (research summary)

| Element | What the sources say | Source |
|---|---|---|
| Era | Belle Époque France, with Victorian motifs and Art Deco | Unreal Engine interview, CNC |
| Core palette | **Black and gold.** Gold highlights over obsidian stone; gold on ~80% of characters | Adobe case study |
| Materials | Obsidian, black marble, black-and-gold metal, dark wood, gold paint | Adobe case study |
| Surface feel | "Living paintings": oil-paint surfaces, brushstroke detail, matte vs. glossy contrast, worn and aged edges | Adobe case study |
| Light | The title is the French term for *chiaroscuro*. The identity is light vs. shadow, hope vs. despair, beauty vs. destruction | Adobe case study, title |
| Mood | Grounded architecture mixed with surreal, abstract elements; atmosphere first | Adobe case study, GamesRadar |
| Signature motifs | A towering Monolith with a painted number; people erased in swirls of dust and **flower petals** | Brothers Brick, Geek Culture |
| UI | Minimal on-screen clutter; paint-infused battle menus; Persona 5 cited as UI influence; players found the ornamental type **hard to read** | TweakTown, Geek Culture, Automaton, Steam threads |

**Takeaway for us:** keep the drama (black, gold, painted light) but keep the text plainer than the game's,
because players found its ornamental type hard to read.

### Intellectual property guardrail

We borrow the *mood*, not the assets. No game logos, screenshots, character names, the Monolith number design,
in-game fonts or quotes ("For those who come after" etc.). Everything is drawn in our own CSS/SVG.

---

## 2. Concept: "Light breaking through the canvas"

Tantriks builds voice AI that turns messy calls into clear outcomes. The *clair-obscur* idea fits:
the page is a dark, painted canvas, and **gold light falls only on what matters**: the headline,
the active card, the primary action. Everything else rests in shadow.

One memorable moment: in the hero, gold **petals of paint drift and gather into the Tantriks mark**,
the reverse of the game's petals that scatter. Our story is building, not erasing.

---

## 3. Color tokens

Dark is the default theme. Light mode becomes "canvas" (an aged ivory painting ground), not plain white.

| Token | Dark (Obsidian) | Light (Canvas) | Role |
|---|---|---|---|
| `--bg` | `#0A0908` obsidian | `#EFE8DA` primed canvas | Page |
| `--bg-alt` | `#12100D` | `#E6DCC8` | Alternate bands |
| `--surface` | `#16130F` black marble | `#F7F2E7` | Panels and cards |
| `--surface-elevated` | `#1E1A14` | `#FFFBF2` | Raised cards, dialogs |
| `--ink` | `#F1E9D8` ivory | `#1A1510` lamp black | Headlines |
| `--ink-secondary` | `#C9BEA8` | `#3F3528` | Body |
| `--ink-muted` | `#8C8270` | `#7A6E5C` | Captions |
| `--gold` | `#C9A24A` leaf gold | `#9C7A2E` (darker for contrast) | Rules, ornaments, focus, active states |
| `--gold-bright` | `#E8C877` | `#B8923A` | Highlights, hover glints |
| `--gold-deep` | `#7A5E24` | `#6B521E` | Gold shadows, pressed states |
| `--accent` (CTA fill) | `#C9A24A` | `#1A1510` | Primary buttons |
| `--accent-ink` | `#0A0908` | `#F7F2E7` | Text on primary |
| `--petal` | `#B23A3A` crimson | `#9E2F2F` | Rare emphasis only (errors, one hero accent) |
| `--border` | `rgba(201,162,74,.14)` | `rgba(26,21,16,.12)` | Hairlines |
| `--border-strong` | `rgba(201,162,74,.32)` | `rgba(26,21,16,.24)` | Frames, inputs |
| `--live` | `#6FBF73` | `#3E8E45` | Status dot only |

Contrast rules: body text ≥ 4.5:1 on its surface; **never set body text in gold**. Gold is for lines,
icons, numerals and large display text only.

The existing gold-and-silver Tantriks logo already matches this palette, so it needs no change.

---

## 4. Typography

| Role | Typeface | Why |
|---|---|---|
| Display (h1–h3) | **Cormorant Garamond** 500–600, with italic | Belle Époque book typography. It's already the font the Tantriks logo file asks for |
| Body and UI | **Jost** 400–500 | A Futura-style geometric sans with an Art Deco feel, and far easier to read than ornamental type |
| Numerals and labels | Cormorant Garamond small caps, `font-variant-numeric: oldstyle-nums` | Replaces JetBrains Mono; numbers read like engraved plaques |

Scale: h1 `clamp(3rem, 7vw, 6rem)` tight leading 0.95; h2 `clamp(2.25rem, 4.5vw, 3.75rem)`; body 17px / 1.65.
Headlines in ivory; key phrases may switch to *italic* (not gold, not bold).
Keep line length under 70 characters. No all-caps labels.

---

## 5. Surfaces, ornament and texture

- **Painted ground:** a subtle SVG turbulence grain plus a faint canvas weave over `--bg`. It replaces the
  hatched page from Ink Orbit.
- **Chiaroscuro light:** each section has one soft, warm radial "lamp" (gold at 6–10% opacity) placed behind
  its focal point. Shadows pool at the edges with a vignette.
- **Gilded frames:** cards get a 1px `--border-strong` frame and small **Art Deco corner ornaments**
  (stepped, fan-shaped SVG), replacing the plain corner brackets. Featured cards get a double gold rule.
- **Dividers:** a thin gold rule with a small diamond or sunburst in the center, between major sections.
- **Brushstroke edges:** section images and the demo panel use a painted, irregular mask edge instead of a
  clean rectangle.
- **Radius:** 0 on frames (gilded frames are square), 2px on inputs and buttons.
- **Shadows:** deep and warm (`0 30px 60px -30px rgba(0,0,0,.7)`), never grey-blue.

---

## 6. Components

- **Primary button:** gold fill with obsidian text. On hover a light sweep runs across it (a "gilding" glint).
- **Secondary button:** transparent with a gold hairline frame; on hover the frame thickens at the corners.
- **Header:** stays compact (logo, search, theme, menu). Obsidian glass with a gold hairline at the bottom
  once scrolled.
- **Menu panel:** dark marble, category titles in Cormorant italic, gold underline for hover.
- **Product cards:** gilded frame and corner ornaments. The live diagrams are redrawn in gold line art on
  obsidian. On hover the card's "lamp" brightens and the ornaments catch light.
- **Pricing:** the featured plan sits in a double-ruled gold frame. The others sit in shadow.
- **Inputs:** ivory text on marble, gold focus ring.

---

## 7. Motion (GSAP, per `editor.md`)

| Moment | Motion | Trigger |
|---|---|---|
| Hero (the one big moment) | Gold paint petals drift in and gather into the Tantriks mark, then the headline is "lit" left to right as if by a lamp | Page load, once |
| Section entrance | Light rises: a section starts in shadow and its lamp fades up as it scrolls in | Scroll, once |
| 21-day pathway | A large engraved numeral counts **21 → 1** as you scroll through the steps. It nods to the Monolith's number, in our own typeface | Scroll, scrubbed |
| Product cards | Existing looping diagrams, redrawn as gold strokes that paint themselves on | On screen |
| Buttons | Gilding glint sweep | Hover |
| Final CTA | A few petals fall past the button | Scroll into view, once |

Reduced motion: petals and counters show their final state, lamps are static, glints are off.

---

## 8. How the current site maps

| Current | Becomes |
|---|---|
| Ink Orbit greys, hatched page | Obsidian and gold, painted canvas grain |
| Newsreader / Manrope / JetBrains Mono | Cormorant Garamond / Jost / Cormorant numerals |
| Corner brackets | Art Deco corner ornaments |
| Hero waveform simulator | Kept, reframed in a gilded frame under a lamp; petal-gather intro added |
| Product cards (grey) | Gilded cards with gold line-art diagrams |
| Pathway steps | Pinned section with the 21 → 1 engraved counter |
| Pricing, FAQ, Solutions | Same content, new frames, rules and lighting |

Content, section order and navigation stay as they are. This is a visual change only.

---

## 9. Risks to weigh before approving

- **Legibility:** dark gold-on-black can look dim on cheap screens. The plan keeps body text ivory and tests
  contrast.
- **Performance:** petals and grain use canvas/SVG and need care on low-end phones. Particles get capped
  and paused off-screen.
- **Tone:** a game-like, theatrical look may read as less "enterprise". The restraint rules (gold only
  where it matters, plain body type) are there to keep it credible for business buyers.
- **Light mode:** "canvas" light mode is new work and will need its own review.

---

## Sources

- [Unreal Engine: Inside the development journey of Clair Obscur: Expedition 33](https://www.unrealengine.com/en-US/developer-interviews/inside-the-development-journey-of-clair-obscur-expedition-33)
- [CNC: The story behind Clair Obscur: Expedition 33](https://www.cnc.fr/web/en/news/the-story-behind-clair-obscur-expedition-33-the-breakout-video-game-from-french-studio-sandfall-interactive_2419300)
- [Adobe: How Substance 3D powered the art of Clair Obscur: Expedition 33](https://blog.adobe.com/en/publish/2025/10/16/how-substance-3d-powered-art-clair-obscur-expedition-33)
- [GamesRadar interview with the creative director](https://gamesradar.com/games/rpg/saving-the-world-with-a-baguette-a-joke-that-went-too-far-shares-clair-obscur-expedition-33s-creative-director-as-we-talk-final-fantasy-persona-and-more)
- [Game8: Sekiro meets Belle Époque meets JRPG](https://game8.co/articles/latest/clair-obscur-expedition-33-is-sekiro-meets-belle-epoque-meets-jrpg)
- [PCGamesN: Lies of P interview](https://www.pcgamesn.com/clair-obscur-expedition-33/interview-lies-of-p)
- [Villa Albertine](https://villa-albertine.org/va/?p=7098567)
- [TweakTown: stripped-back UI](https://www.tweaktown.com/news/104172/clair-obscur-expedition-33s-stripped-back-ui-puts-immersion-first/index.html)
- [Automaton: Persona 5 as UI reference](https://automaton-media.com/en/news/clair-obscur-expedition-33-lead-says-persona-5-is-the-best-game-in-the-world-when-it-comes-to-ui-and-combat-visuals/)
- [Geek Culture review](https://geekculture.co/geek-review-clair-obscur-expedition-33/)
- [The Brothers Brick: Lego tribute](https://www.brothers-brick.com/2025/06/24/a-haunting-lego-tribute-to-an-rpg-as-french-as-baguettes-and-brie/amp)
- [Steam discussion on font readability](https://steamcommunity.com/app/1903340/discussions/0/592895445665148486)

## Text sizes, page width and the opening scene (updated 29 December 2026)

- **Five text sizes only:** `text-display`, `text-heading`, `text-title`, `text-body` and `text-small`, set in `src/index.css`. Don't add new sizes in components.
- **One width:** put `wrap` on every section's inner box. Section heads split 7 and 5 columns, or 5 and 7 when a list sits on the right.
- **Gold means "press this" or "selected".** Frames, rules and small icons stay gold as trim. Labels and job titles use the ink colours.
- **Buttons:** `btn btn-gild` for the main action, `btn btn-line` for a second one. One main button per section.
- **Opening scene** (`src/components/hero/voiceField.ts`): petals form a voice on the left and settle into written lines on the right. Scrolling settles all of them. It pauses when off screen and shows one still picture when the visitor prefers less motion.
