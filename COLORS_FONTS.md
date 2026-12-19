# Colors & Typography

Everything below is defined in one place — `src/styles/global.css` — so changing a color or
font anywhere updates the whole site at once.

## Color palette (updated — dark mode, black as the primary/dominant color)

| Role | Name | Hex | Used for |
|---|---|---|---|
| Background | Near-black | `#0A0A0C` | Page background |
| Background (alt) | Dark charcoal | `#16161A` | Alternating section backgrounds, card fill |
| Text | Near-white | `#F2F2F4` | Headlines, body text |
| Secondary text | Light gray | `#A3A3AB` | Labels, meta text, captions |
| Secondary text (lighter) | Dim gray | `#6C6C74` | Placeholder labels, faint text |
| **Accent (identity color)** | Brightened professional blue | `#5B8DEF` | Links, buttons, highlighted numbers, active states |
| Borders | Dark neutral gray | `#2A2A30` | Dividers, card borders |

Black is now the dominant/background color (not just text), with near-white content on
top and the same calm blue carrying the "identity" accent role — brightened a notch
from the earlier light-mode blue (`#2452B0` → `#5B8DEF`) so it still reads clearly
against a dark background. Card/button shadows were also reworked for dark mode: a flat
black shadow is invisible on a near-black background, so hover states now use a subtle
accent-tinted glow plus a brighter surface color instead.

## Layout & interaction refresh

Cards, buttons and small elements now use a consistent **soft-rounded, shadow-on-hover**
treatment (see the `.surface-card` / `.btn-primary` / `.btn-secondary` helper classes at
the bottom of `global.css`):
- Cards (experience items, expertise grid, approach steps, project cards) are rounded
  (`rounded-2xl`), have a subtle resting shadow, and lift slightly with a stronger shadow
  on hover.
- Buttons and form inputs use rounded corners (`rounded-xl`) with a similar hover lift /
  focus ring, instead of the previous flat rounded-full / sharp-edged mix.
- The Areas of Expertise and My Approach sections were changed from plain divided rows
  into proper card grids, matching the rest of the page's new card language.

If you want sharper corners instead of rounded, or a different hover style (e.g. no lift,
just a border-color change), that's a one-place change in `global.css`.

## Typography (updated — clean, simple, modern; no calligraphic/heritage styling)

| Role | Arabic | English |
|---|---|---|
| Display / headlines | **Cairo** (bold/extra-bold weight) | **Inter** (bold/extra-bold weight) |
| Body text | **Cairo** (regular/medium weight) | **Inter** (regular/medium weight) |

After going through a calligraphic-Naskh direction (Amiri/El Messiri) that didn't land
well, the site now uses **one clean, modern, highly legible typeface per language** —
Cairo for Arabic, Inter for English — varying only by weight between headlines and body
text. This is the same approach used by most modern professional/SaaS sites, and avoids
any "old-fashioned" or "generic tech-logo" feel.

Both load automatically based on each page's `lang` attribute
(`src/layouts/BaseLayout.astro`) — nothing to switch manually per page.

**A note on "سلمى" (Salma):** that's a paid font (sold on Sellfy / as "Salma Pro" by
TypeType), so it isn't bundled here without your go-ahead on the cost. If you buy a
license later, swapping it in is a small change: add its font files and update one line in
`global.css`.

## Wordmark

The site's wordmark is the lowercase word **`alialsalhi`** set in the display font — no
separate logo file needed. `public/favicon.svg` uses a minimal monogram "a" as a starting
point for the favicon/small-space mark.

## Where to change things

- Colors & fonts: `src/styles/global.css` (the `@theme` block at the top)
- Font `<link>` tags: `src/layouts/BaseLayout.astro`
