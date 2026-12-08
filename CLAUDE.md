# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # start Next.js dev server (localhost:3000)
npm run build    # production build
npm run start    # serve production build
npm run lint     # eslint over the project
```

There is no test suite configured.

## Architecture

Single-page portfolio, Next.js App Router. `app/page.tsx` stacks the sections in order:
Hero → About → Work → Toolkit → Contact → Footer (all in `app/components/`).

- **Design spec**: `docs/design-handoff/README.md` is the source of truth for tokens, copy,
  layout and animation constants. `docs/design-handoff/reference/` is the HTML reference
  (preview runtime only, not shipped, excluded from lint).
- **Content**: projects, toolkit groups, links and SEO strings live in `lib/site.ts`.
- **Styling**: Tailwind v4 (CSS-first, no `tailwind.config.ts`) for preflight and tokens;
  section styles are plain classes in `app/globals.css`. Palette is strictly ink/paper, no accent color.
- **Motion**: `app/components/effects.tsx` is the one client component that runs every effect
  in a single `requestAnimationFrame` loop. Sections are server components that opt in with
  data attributes (`data-mag`, `data-sx`, `data-par`, `data-mq`, `data-reveal-sec`/`data-w`, `data-critter`).
  The hero intro is CSS transitions gated by `html.intro` (added by an inline script in
  `layout.tsx`, removed by Effects). Everything is skipped under `prefers-reduced-motion`;
  magnetic letters only run on `(pointer: fine)`. No custom cursor or cursor trail (removed on request).
- **Glass nav**: `app/components/glass-nav.tsx` floats at the top once `.hero-header` scrolls out of view; it turns dark over `[data-theme="dark"]` sections and mirrors `data-nav-shown`/`data-nav-theme` onto `<html>` for the mobile Menu toggle.
- **Mobile (< 768px)**: `app/components/mobile-menu.tsx` replaces the header nav with a
  full-screen menu; mobile overrides live in the last block of `globals.css`.
- **Contact form**: `app/components/contact-form.tsx` posts directly to Formspree
  (`formEndpoint` in `lib/site.ts`), with client-side validation and a `_gotcha` honeypot.
- Fonts: Inter + Mrs Saint Delafield via `next/font/google` in `app/layout.tsx`.
- `public/signature/` holds email-signature assets referenced from outside the site; keep the paths stable.
