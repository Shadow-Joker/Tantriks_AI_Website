# Design system

The current design reference is **[design_33.md](design_33.md)**: the "Clair Obscur" system (chiaroscuro, obsidian and canvas grounds, gold used only where it matters, Cormorant Garamond + Jost).

The earlier monochrome "Ink Orbit" system that this file used to describe is retired. It is still in git history (commit c2f5937 and earlier) if it is ever needed.

## Where the system lives in code

| Piece | File |
|---|---|
| Colour, type and surface tokens (`:root` = Canvas light, `html.dark` = Obsidian) | `src/index.css` |
| Utilities: `.lamp`, `.gilded`, `.gilded-double`, `.gold-rule`, `.btn-gild`, `.eyebrow`, page grain and vignette | `src/index.css` |
| Fonts (Google Fonts link) and default theme-colour | `index.html` |
| Dark-first default theme | `src/context/ThemeContext.tsx` |
| Hero petal-gather intro | `src/components/hero/HeroPetals.tsx` |
| Site copy, team, pricing, launch switches | `src/lib/site.ts` |
| Home and product sections | `src/components/sections/ProductSections.tsx` |
| Pages written to HTML at build | `scripts/prerender.mjs`, `src/entry-server.tsx` |
| Falling petals on the final CTA | `src/components/sections/FallingPetals.tsx` |
| Gold section divider | `src/components/sections/GoldRule.tsx` |

Navigation: four links (Product, Pricing, About, Contact), in a menu panel below the `lg` width; see `MAIN_MENU` in `src/lib/site.ts`.
