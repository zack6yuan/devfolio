# Glass floating nav — design

**Why:** the desktop nav lives in the hero and scrolls away with it, leaving no nav for the rest of the page. Zack wants a floating, glass-like nav.

## Approaches
- **A. Always-on glass bar replacing the hero header**: simplest, but changes the designed hero and/or stacks two navs.
- **B. Hero header unchanged; glass bar slides in after the hero header scrolls out of view** *(picked)*: keeps the hero as designed and adds the nav only where it's missing.

## Design (Zack decided: B, square corners)
- Fixed bar floating near the top, inset to the page gutter, **square corners** (matches the site's 0-radius rule).
- Frosted glass: translucent background + backdrop blur, 1px hairline border.
- Adapts to what's under it: dark glass + white text over ink sections (hero, contact, footer); light glass + ink text over paper sections.
- Contents (desktop): signature, About · Work · Toolkit · Contact, "Let’s talk" button (renamed from "Get in touch" at Zack’s request).
- Slides down + fades in once the hero header leaves the viewport; slides away when scrolling back to the top.
- Mobile (< 768px): the bar holds the signature + Menu toggle, replacing today's solid black Menu box. The full-screen menu itself is unchanged.

## Builder's calls
- Exact blur, opacity and bar height; detection method for the section under the bar.
- Reduced motion: no slide, just show/hide. Browsers without `backdrop-filter`: more opaque background so text stays readable.
