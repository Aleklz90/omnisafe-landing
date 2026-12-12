# OmniSafe: landing page

Single-page site for OmniSafe Security Group.

- Next.js (App Router) + TypeScript
- Tailwind CSS v4 (tokens in `src/app/globals.css`)
- Motion (`motion/react`) for reveals, tabs, slider, accordion, count-up
- Fonts: Geist, Geist Mono, Geist Pixel (`geist` package), JetBrains Mono

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Checks (the same ones CI runs on every push and pull request):

```bash
npm run typecheck      # next typegen + tsc --noEmit
npm run lint           # ESLint, zero warnings allowed
npm run format:check   # Prettier; `npm run format` to fix
```

A pre-commit hook (husky + lint-staged) runs ESLint and Prettier on staged
files.

## Structure

- `src/content/site.ts`: all copy and links
- `src/components/`: one file per section (`Hero`, `Stats`, `Directions`,
  `Audience`, `Steps`, `Principles`, `Faq`, `Contact`, `Footer`) plus shared
  pieces in `Shell.tsx` (`Band`, `SectionHeading`, `TerminalLine`)
- `src/app/page.tsx`: section order

## Open items

Search the code for `TODO(` to find each one.

**Mobile first.** Base styles are the 390px layout; `md:` (768) and `lg:`/`xl:`
(1024/1280) add the tablet and desktop layouts. The mobile layout follows the
structure and measurements of the Figma mobile frame (`236:2698`): floating
nav bar, swipeable stat and step cards, directions as an accordion (tabs from
`lg` up), two-column audience grid. Its exact colours, icons and any text that
differs from desktop still need a full read of that frame. Tablet has no
design and is interpolated.

Signal link and legal page links are placeholders.
