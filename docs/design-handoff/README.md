# Handoff: zackyuan.dev — Personal Portfolio (v3)

## Overview
A single-page personal developer portfolio for Zack Yuan, Full Stack Web Developer in Tulsa, OK. Sections, top to bottom: Hero → About → Work → Toolkit → Contact → Footer. The site is motion-forward (magnetic letters, cursor trail, scrolling project marquees, cursor-following project previews, an intro animation) on a strict black / off-white palette with no accent color.

## About the design files
`reference/Zack Yuan v3.dc.html` is a **design reference built in HTML**, not production code. It runs in a small custom runtime (`support.js`) and uses a design-tool image placeholder (`image-slot.js`); neither should ship. The task is to **recreate this design in a real codebase**. Recommended stack, matching Zack's own: **Next.js (App Router) + TypeScript + Tailwind CSS**, deployed on Vercel. Implement the animations with a single `requestAnimationFrame` loop in a client component, or with GSAP, whichever you prefer. The behavior and constants below are the spec.

To view the reference, open the `.dc.html` file in a browser with `support.js` alongside it.

## Fidelity
**High-fidelity.** Colors, type, spacing, copy and interactions are final. Recreate them pixel-accurately. All copy below is final and should be used verbatim.

---

## Design tokens

### Colors
| Token | Hex | Use |
|---|---|---|
| ink | `#141210` | Hero and contact/footer backgrounds, primary text on light, borders, hover fill |
| paper | `#F3F2EE` | Page background (About, Work, Toolkit), text on ink hovers |
| white | `#FFFFFF` | Text on hero/contact, buttons |
| bone | `#EEEAE0` | Footer link text |
| muted-1 | `#6B665F` | Section labels "(About)" etc. on paper, secondary text |
| muted-2 | `#8C877F` | Tertiary text, grey second sentences, labels on ink |
| muted-3 | `#B9B5AE` | Heading trailing period ".", sub-text on hero |
| muted-4 | `#C9C5BE` | Unrevealed words in the About headline |
| muted-5 | `#7A766F` | "Tulsa, OK" in hero |
| rule-light | `#D9D6CF` | Experience list dividers |
| rule-dark | `#3A3833` | Dividers and input underlines on ink |
| placeholder | `#55524C` | Input placeholders on ink, period in "Let's talk." |
| grid line | `rgba(255,255,255,.18)` outer, `rgba(255,255,255,.10)` inner | Hero grid |

Selection: background `#141210`, text `#fff`. There is no accent color; the user explicitly removed orange.

### Typography
- **Inter** (Google Fonts, variable `opsz 14..32`, `wght 400..900`) for everything.
- **Mrs Saint Delafield** (Google Fonts) for the signature logo only.
- Display headings use tight negative tracking: `-0.065em` to `-0.09em`.

| Role | Size | Weight | Line-height | Tracking |
|---|---|---|---|---|
| Hero name "zack yuan" | `clamp(56px, min(8.5vw,18vh), 200px)`, lowercase | 700 | .82 | -0.09em |
| Section H2 | `clamp(44px, 6vw, 92px)` | 700 | .94 | -0.065em |
| Marquee project text | `clamp(64px, 11vw, 180px)`, uppercase | 700 | .92 | -0.07em |
| "Let's talk." | `clamp(64px, 9vw, 160px)` | 700 | .88 | -0.07em |
| About body | `clamp(20px, 1.9vw, 28px)` | 500 | 1.25 | -0.04em |
| Hero title line | `clamp(18px, 1.6vw, 24px)` | 500 | 1 | -0.04em |
| Toolkit category | `clamp(20px, 1.8vw, 26px)` | 700 | 1 | -0.05em |
| Toolkit chip | `clamp(16px, 1.3vw, 19px)` | 500 | 1 | -0.03em |
| Section label "(About)" | 14px | 500 | — | 0 |
| Small meta / caps lines | 13px uppercase | 600 | — | 0.03em |
| Signature (nav) | 44px Mrs Saint Delafield | 400 | 1 | 0 |
| Signature (footer) | 64px Mrs Saint Delafield | 400 | 1 | 0 |

### Spacing and layout
- Horizontal page gutter: **10%** of the viewport on every section.
- Section vertical padding: `clamp(96px, 12vw, 160px)`.
- Two-column sections use `grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr))` with a gap of `56px 64px`, collapsing to one column on narrow screens.
- Border radius is **0 everywhere**, except the hero "Let's talk" circle (50%) and the cursor dot.
- Shadows only on the project preview card: `0 30px 60px rgba(0,0,0,.35)`.

---

## Sections

### 1. Hero (`#top`)
- Full-bleed, `min-height: max(100vh, 760px)`, background ink, text white, `overflow: hidden`.
- **Grid overlay** (decorative, pointer-events none): vertical lines at 10%, 36.67%, 63.33% and 90% (the outer two at .18 alpha, the inner two at .10), horizontal lines at 30% and 64%. Light "+" marks (18px, weight 300), centered on intersections at (10%,30%), (36.67%,30%), (63.33%,30%), (90%,30%), (10%,64%), (90%,64%), (10%,96%) and (90%,96%).
- **Header** (absolute top, padding `22px 10%`, flex space-between):
  - Left: "Zack Yuan" in Mrs Saint Delafield 44px, links to the top.
  - Center nav (14px, underlined, offset 4px, gap `clamp(20px, 4vw, 56px)`): About · Work `(02)` (count superscript at 10px, 70% opacity) · Contact.
  - Right: "Get in touch" button, white bg, ink text, 13px 600 uppercase, letter-spacing .04em, padding `10px 18px`, square corners. On hover: transparent bg, white text, `inset 0 0 0 1px #fff`. Links to `mailto:zack6yuan@gmail.com`.
- **Portrait**: transparent-background cutout (`assets/portrait-cutout.webp`), bottom-anchored, horizontally centered, width `min(56vw, 760px)`, height 88%, `object-fit: contain`. No background box behind it.
- **Bottom-left block** (absolute, left 10%, bottom 7%, padding-left 12px, gap 8px):
  - Title line: a 40px × 1px white rule, then "Full Stack Web Developer" (white), then "Tulsa, OK" (`#7A766F`), with a gap of 14px.
  - H1 "zack yuan": each letter is its own span (for the magnetic effect), with a word gap of .22em.
- **Bottom-right CTA** (absolute, right 10%, bottom 9%): right-aligned text with "Let's talk" (`clamp(22px, 2vw, 30px)`, 700, -.05em) above "zack6yuan@gmail.com" (13px, `#B9B5AE`), then a 72px circle with a 1px white border holding "↗" at 24px. The circle fills white with ink arrow on hover. Links to mailto.

### 2. About (`#about3`)
Two columns on paper.
- **Left**: H2 headline, balanced wrapping, `max-width: 14ch`: **"I turn bold ideas into real, working products."** Each word is a span, starting at `#C9C5BE` and turning ink one by one as the section scrolls into view (see Interactions).
- **Right** (gap 56px):
  - Label "(About)", then this paragraph: "I'm a full-stack web developer in Tulsa, Oklahoma. Professionally, I build custom client sites and WordPress builds, powered by Claude Code and AI workflows." followed by, in `#8C877F`: "Front-end development is my passion, and on my own time I build with React, Next.js, and TypeScript."
  - A list with 1px `#D9D6CF` top borders and a closing bottom border. Each row is a grid of `96px | 1fr | auto` with 18px vertical padding:
    - **Experience**: [Leadline Performance Marketing ↗](https://leadlinemarketing.com) (underlined link, new tab), dates "Feb 2026 – Present", sub-line "Web Developer · Custom client sites, WordPress, Claude Code & AI workflows".
    - **Education**: [Atlas School ↗](https://atlasschool.com), dates "20 months", sub-line "Computer Science & Full-Stack Web Development".

### 3. Work (`#work3`)
- Label "(Work)" and the H2 "Selected work" with a trailing "." in `#B9B5AE`.
- Two full-width rows, each a link opening in a new tab, with a 1px ink top border (the last row also has a bottom border) and 20px vertical padding. **Hover inverts the row**: ink background, paper text, transition .3s.
  - Each row has a **marquee line** of the category repeated with "✦" (uppercase, huge), followed by a meta line (13px 600 uppercase, padding `12px 10% 0`) with the description on the left and the URL on the right.
  - Row 1: marquee "INDOOR GOLF ✦"; meta "JK Mulligan · Launch site for a new indoor golf spot in Broken Arrow" / "jkmulligan.com ↗"; link https://jkmulligan.com.
  - Row 2: marquee "AUTO REPAIR ✦"; meta "Interparts of Tulsa · A local Tulsa automotive repair shop" / "interpartsoftulsa.com ↗"; link https://interpartsoftulsa.com.
  - The marquee uses category names on purpose; the client wanted business names kept out of the giant text.
  - **Case studies (added 2026-12)**: rows are native `<details>` that expand in place instead of linking out. The meta line's right side reads "Case study +" (the + rotates to × when open), and an open row stays inverted. The panel has three columns (one on mobile) under a 1px `#3A3833` rule: "Challenge", "What I built" and "Stack" (no parentheses), with the live-site link ("jkmulligan.com ↗") under Stack. Height animates via `::details-content` where supported, otherwise it opens instantly; no transition under reduced motion. Copy lives in `lib/site.ts` (`challenge`, `built`, `stack`).

### Characters (added 2026-12)
Two small original characters (`app/components/critter.tsx`, inline SVG, `aria-hidden`), ink bodies with paper dot eyes (4-unit radius):
- **Blob** (64×56 dome): peeks over the top border of the first Work row, `right: calc(gutter + 48px)`, clipped to its top 36px. It pops up with a springy .7s translate when it scrolls into view.
- **Dot** (round, 0.26em of the heading): replaces the period of "Let's talk" in Contact, sitting on the baseline with a 0.05em gap, inverted (white body, ink eyes) for the dark section. Rendered inline in the link so it scales with the heading. (Earlier tries, a pill in Toolkit and a square perched on the period, were removed at the owner's request.)
- Eyes blink with CSS on staggered loops (4.3s / 5.1s). On `(pointer: fine)` they follow the pointer up to 3 units (ease .15) from the Effects loop. Under reduced motion they're static and the blob is already up. Mobile: the blob shrinks to 48px wide; the dot scales with the heading.

### 4. Toolkit (`#toolkit3`)
Two columns on paper.
- **Left**: label "(Toolkit)", H2 "What I build with." (`max-width: 10ch`), then a subheading (17px, `#6B665F`, `max-width: 34ch`, 8px top margin): "Trained in traditional software development, I know how the code works from the ground up. At work and on my own projects, AI-accelerated workflows just help me ship it faster." **Not sticky**: making it sticky caused it to overlap the list in single-column layout.
- **Right**: three rows, each with a 1px ink top border (plus a closing bottom border) and 28px vertical padding, laid out as a grid of `minmax(0,180px) | 1fr`:
  - Left cell: number (12px, `#8C877F`), category name, one-line note (13px, `#6B665F`).
  - Right cell: wrapping chips with an 8px gap. Each chip has padding `10px 16px`, a 1px ink border, square corners, `white-space: nowrap`, and inverts (ink bg, paper text) on hover.
  - **01 Front-end**, "Interfaces & apps": React, Next.js, TypeScript, Tailwind CSS
  - **02 WordPress**, "Custom CMS builds": WordPress, ACF, Gravity Forms, Kinsta
  - **03 AI**, "Faster, smarter shipping": Claude Code, MCP, AI workflows

### 5. Contact (`#contact3`)
Ink background, padding `clamp(64px, 8vw, 120px) 10% 32px`, two columns.
- **Left, form**: Name, Email (type email) and Message (textarea, 3 rows). Labels are 13px 500 `#8C877F`. Inputs have a transparent background, white text at `clamp(20px, 1.8vw, 26px)`/500/-.03em, a 1px `#3A3833` bottom border only, and padding `4px 0 14px`; the border turns white on focus. Placeholders: "Your name", "you@company.com", "What are you building?". Submit button: white, ink text, 15px 600, padding `16px 24px`, square corners, label "Send message ↗"; on hover it becomes transparent with white text and keeps its 1px white border.
- **Right**: label "(Contact)", then "Let's talk." (the "." in `#55524C`) linking to mailto with hover opacity .6, then this paragraph: "I'm not actively looking for a new role right now, but I'm always open to new ideas and collaboration." followed by, in `#8C877F`: "Based in Tulsa. Reach out, and let's see where it goes."

### 6. Footer
Ink background, padding `0 10% 32px`.
- Top grid (`auto-fit, minmax(180px, 1fr)`, 1px `#3A3833` top border, 56px vertical padding):
  - Brand block (spans 2): "Zack Yuan" signature at 64px, then "Full Stack Web Developer building custom sites, WordPress builds and front-end experiences." (15px, `#8C877F`, max 32ch).
  - **Navigate**: About, Work, Toolkit, Contact.
  - **Connect**: Email (mailto), GitHub ↗ (https://www.github.com/zack6yuan), LinkedIn ↗ (https://www.linkedin.com/in/zack6yuan).
  - **Based in**: "Tulsa, OK" and a live local time, e.g. "3:42 PM local" (`America/Chicago`, updated every 30s).
  - Column headings: 13px 500 `#6B665F`. Links: 16px 500 -.02em `#EEEAE0`, hover opacity .6.
- Bottom bar (1px top border, 20px padding-top, 13px `#8C877F`): "© 2026 Zack Yuan. All rights reserved." on the left, "Back to top ↑" on the right.

---

## Interactions and behavior
Every effect below must be skipped when `prefers-reduced-motion: reduce` is set. Desktop-only effects (cursor, trail, magnetic letters, preview card) should be disabled on `(pointer: coarse)`.

1. **Custom cursor**: a 20px white dot with `mix-blend-mode: difference`, fixed, following the pointer with lerp 0.25 per frame. The native cursor is hidden only on `(pointer: fine)`. There is **no grow-on-hover**; the client removed it.
2. **Dashed cursor trail**: a full-viewport fixed canvas (`mix-blend-mode: difference`, z-index above content, pointer-events none) storing up to 70 pointer points. Each frame it draws segments with dash `[6, 8]`, width 1.5px, white, at alpha decaying ×0.965 per frame, and drops points below alpha 0.03.
3. **Magnetic letters** (hero H1): for each letter, compute the distance from the pointer to the letter's center (excluding its current offset). Within R = 260px, push the letter away with force `(1 - d/R)² × 100` px along the direction vector and rotate it by `force × 0.22` deg. Each frame, ease toward the target by 0.14.
4. **Name scroll drift**: translate the H1 horizontally by `-0.6 × min(scrollY, innerHeight) × 0.6` px.
5. **Portrait / CTA parallax**: translate by `(pointerOffsetFromCenter × k, pointerOffsetY × k − scrollY × k × 6)`, with k = 0.015 for the portrait and −0.02 for the "Let's talk" CTA.
6. **Intro animation** (on load, once):
   - Grid lines scale from 0 (vertical lines from the top, horizontal lines from the left) over 1.4s with `cubic-bezier(.7,0,.2,1)`, staggered 90ms per line.
   - "+" marks fade in over .6s after a 1.1s delay.
   - Header, portrait, title line and CTA fade in and move up 24px over .9–1.1s with `cubic-bezier(.2,.8,.2,1)`, at delays of 200, 500, 1100 and 1300ms respectively.
   - Name letters rise 80px with opacity from 0 and a slight +8° rotation, eased with `1 − (1 − t)⁴` over 1000ms, starting at 350ms and staggered 55ms per letter.
7. **About headline reveal**: progress `p = clamp((innerHeight × 0.85 − sectionTop) / (sectionHeight × 0.6), 0, 1)`. The first `round(p × wordCount)` words are ink and the rest `#C9C5BE`, each with a .3s color transition.
8. **Project marquees**: each line has its content repeated, and scrolls continuously by `0.6 + |scrollVelocity| × 0.35` px per frame, wrapping by the width of one repeat unit. Skew it with `skewX(clamp(−vel × 0.2, −10°, 10°))`. Scroll velocity is a lerp of the per-frame `scrollY` delta at 0.12.
9. **Project preview card**: a fixed card, `min(380px, 40vw)` wide at a 3:2 aspect ratio, that follows the pointer centered on it with lerp 0.12. It shows the screenshot for the hovered row, scales `.7 → 1` and fades in on enter, and tilts by horizontal velocity (clamped to ±8°). Transitions: opacity .25s, transform .45s `cubic-bezier(.2,.8,.2,1)`. **Screenshots for both sites are still needed** (see Assets).
10. **Contact form**: in the reference, submit builds a `mailto:` link with the subject "Hello from {name}" and the body "{message}\n\n— {name} ({email})", and the button label changes to "Opening your mail app…". **In production, replace this with a real submission**: a Next.js route handler or server action using Resend, or Formspree. Add validation (required name and email, valid email format), plus loading, success and error states styled like the button.
11. Anchor links scroll smoothly to the sections.

## State
- Pointer position, the smoothed cursor and preview positions, scroll velocity, and the index of the active preview: all held in refs, never React state.
- Footer clock: the time string, updated every 30s.
- Contact form: field values plus a status of `idle | sending | sent | error`.

## Responsive notes (to finish in the build)
The reference was designed at desktop widths. In production:
- Below about 768px, stack the hero: the name and title at the bottom, the portrait scaled to the width of the screen, and the "Let's talk" CTA below the name or hidden in favor of the header button.
- Collapse the header nav into a simple menu, or keep three links with smaller gaps.
- Turn off the cursor, trail, magnetic letters and preview card on touch devices.
- Keep marquee font sizes from overflowing vertically. The clamps handle most cases.

## Assets
- `assets/portrait-cutout.webp`: hero portrait, transparent background. Supplied by Zack.
- `assets/headshot.webp`: a headshot supplied earlier. It is **no longer used** in the design but is kept here in case it's wanted for OG images or the favicon.
- **Needed**: 3:2 screenshots of jkmulligan.com and interpartsoftulsa.com for the hover preview card.
- **Needed for launch**: favicon (signature or "ZY" monogram), page `<title>` and meta description, and an Open Graph share image.
- Fonts: Inter and Mrs Saint Delafield via `next/font/google`.

## Files
- `reference/Zack Yuan v3.dc.html`: the full design reference. Markup with inline styles, plus the animation logic in the `class Component` script at the bottom.
- `reference/support.js` and `reference/image-slot.js`: preview runtime only. Do not port them.
- `assets/`: images described above.
