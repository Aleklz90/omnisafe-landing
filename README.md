# OmniSafe — landing page

Single-page site for OmniSafe Security Group, built from the Figma file
“OmniSafe” (frame `OmniSafe · Desktop wireframe`, node `231:1486`).

- Next.js (App Router) + TypeScript
- Tailwind CSS v4 (tokens in `src/app/globals.css`)
- Motion (`motion/react`) for reveals, tabs, slider, accordion, count-up
- Fonts: Geist, Geist Mono, Geist Pixel (`geist` package), JetBrains Mono

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Structure

- `src/content/site.ts` — all copy and links
- `src/components/` — one file per section (`Hero`, `Stats`, `Directions`,
  `Audience`, `Steps`, `Principles`, `Faq`, `Contact`, `Footer`) plus shared
  pieces in `Shell.tsx` (`Band`, `SectionHeading`, `TerminalLine`)
- `src/app/page.tsx` — section order

## Open items

Search the code for `TODO(` to find each one.

**Assets not yet exported from Figma** (stand-ins are in place):
logo mark, hero glow image and noise overlay, per-tab ASCII illustrations,
principles slide background, plus/minus/arrow icons, principles nav buttons,
footer wordmark vector, the 16px corner markers at section joins.

**Copy that is incomplete** (`TODO(copy)` in `src/content/site.ts`):
direction tabs 02–06, principles 02–05, FAQ answers, contact heading and
lead, hero rotating phrases 03–06, the “Як ми працюємо” lead.

**Mobile first.** Base styles are the 390px layout; `md:` (768) and `lg:`/`xl:`
(1024/1280) add the tablet and desktop layouts. The mobile layout follows the
structure and measurements of the Figma mobile frame (`236:2698`): floating
nav bar, swipeable stat and step cards, directions as an accordion (tabs from
`lg` up), two-column audience grid. Its exact colours, icons and any text that
differs from desktop still need a full read of that frame. Tablet has no
design and is interpolated.

Signal link and legal page links are placeholders.
