"use client";

import { useEffect } from "react";

/*
 * Every motion effect on the page runs from this one requestAnimationFrame
 * loop. Sections are server-rendered and opt in through data attributes:
 *
 *   [data-mag]          hero letters: intro rise + magnetic push
 *   [data-sx]           horizontal drift on scroll (factor)
 *   [data-par]          pointer/scroll parallax (factor)
 *   [data-reveal-sec]   section whose [data-w] words light up on scroll
 *   [data-mq]           marquee line, scrolls with velocity skew
 *   [data-critter]      character: gets .up in view; [data-gaze] eyes follow the pointer
 *
 * All per-frame state lives in local variables, never React state.
 * Constants follow docs/design-handoff/README.md ("Interactions").
 */

const easeOutQuart = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

// Magnetic name letters. Softer than the handoff (R 260, push 100px,
// tilt x0.22, ease 0.14) at the owner's request: letters moved too much.
const MAG_RADIUS = 200;
const MAG_PUSH = 36;
const MAG_TILT = 0.15;
const MAG_EASE = 0.1;

// Character eyes: max pupil travel (SVG units) and follow easing.
const GAZE_MAX = 3;
const GAZE_EASE = 0.15;

export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;
    const desktopFx = fine && !reduce;
    const q = <T extends HTMLElement = HTMLElement>(s: string) =>
      Array.from(document.querySelectorAll<T>(s));

    const words = q("[data-reveal-sec] [data-w]");
    const revealSec = document.querySelector<HTMLElement>("[data-reveal-sec]");

    if (reduce) {
      root.classList.remove("intro");
      words.forEach((w) => w.classList.add("lit"));
      return;
    }

    // Start the CSS-driven intro (grid lines, + marks, [data-in] blocks).
    let introRaf = requestAnimationFrame(() => {
      introRaf = requestAnimationFrame(() => root.classList.remove("intro"));
    });

    const letters = q("[data-mag]").map((el) => ({ el, x: 0, y: 0, r: 0 }));
    const drift = q("[data-sx]").map((el) => ({ el, k: Number(el.dataset.sx) }));
    const parallax = q("[data-par]").map((el) => ({ el, k: Number(el.dataset.par) }));
    const marquees = q("[data-mq]").map((el) => ({
      el,
      dir: Number(el.dataset.dir) || -1,
      x: 0,
      unit: 1,
    }));
    const critters = Array.from(document.querySelectorAll<SVGSVGElement>("[data-critter]")).map(
      (el) => ({ el, gaze: el.querySelector<SVGGElement>("[data-gaze]"), x: 0, y: 0, up: false }),
    );
    const measureMarquees = () =>
      marquees.forEach((m) => {
        m.unit = (m.el.firstElementChild as HTMLElement | null)?.offsetWidth || 1;
      });
    measureMarquees();

    const resize = () => measureMarquees();
    addEventListener("resize", resize);
    // Webfonts change marquee widths once they load.
    document.fonts?.ready.then(measureMarquees);

    let mx = -9999;
    let my = -9999;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      mx = e.clientX;
      my = e.clientY;
    };
    addEventListener("pointermove", onMove, { passive: true });

    let sy = scrollY;
    let vel = 0;
    let lit = -1;
    const t0 = performance.now();
    let raf = 0;

    const frame = () => {
      const now = performance.now();
      const y = scrollY;
      vel += (y - sy - vel) * 0.12;
      sy = y;
      const vh = innerHeight;

      const heroVisible = y < vh * 1.2;
      if (heroVisible) {
        const ox = mx > -999 ? mx - innerWidth / 2 : 0;
        const oy = my > -999 ? my - vh / 2 : 0;
        drift.forEach((o) => {
          o.el.style.transform = `translateX(${o.k * Math.min(y, vh) * 0.6}px)`;
        });
        parallax.forEach((o) => {
          o.el.style.transform = `translate(${ox * o.k}px,${oy * o.k - y * o.k * 6}px)`;
        });

        // Name letters: intro rise, then magnetic push away from the pointer.
        letters.forEach((o, i) => {
          const k = easeOutQuart((now - t0 - 350 - i * 55) / 1000);
          const iy = (1 - k) * 80;
          let tx = 0;
          let ty = 0;
          let tr = 0;
          if (desktopFx && mx > -999) {
            const r = o.el.getBoundingClientRect();
            const dx = r.left + r.width / 2 - o.x - mx;
            const dy = r.top + r.height / 2 - o.y - iy - my;
            const d = Math.hypot(dx, dy) || 1;
            if (d < MAG_RADIUS) {
              const f = (1 - d / MAG_RADIUS) ** 2 * MAG_PUSH;
              tx = (dx / d) * f;
              ty = (dy / d) * f;
              tr = (dx / d) * f * MAG_TILT;
            }
          }
          o.x += (tx - o.x) * MAG_EASE;
          o.y += (ty - o.y) * MAG_EASE;
          o.r += (tr - o.r) * MAG_EASE;
          o.el.style.opacity = String(k);
          o.el.style.transform = `translate(${o.x}px,${o.y + iy}px) rotate(${o.r + (1 - k) * 8}deg)`;
        });
      }

      // About headline reveal
      if (revealSec) {
        const r = revealSec.getBoundingClientRect();
        const p = clamp((vh * 0.85 - r.top) / (r.height * 0.6), 0, 1);
        const n = Math.round(p * words.length);
        if (n !== lit) {
          words.forEach((w, i) => w.classList.toggle("lit", i < n));
          lit = n;
        }
      }

      // Marquees
      const skew = clamp(-vel * 0.2, -10, 10);
      marquees.forEach((m) => {
        m.x += m.dir * (0.6 + Math.abs(vel) * 0.35);
        m.x = ((m.x % m.unit) + m.unit) % m.unit;
        m.el.style.transform = `translateX(${-m.x}px) skewX(${skew}deg)`;
      });

      // Characters: pop up once in view, eyes track the pointer.
      critters.forEach((c) => {
        const r = c.el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        if (!c.up && r.top < vh * 0.9) {
          c.up = true;
          c.el.classList.add("up");
        }
        if (!desktopFx || !c.gaze) return;
        let tx = 0;
        let ty = 0;
        if (mx > -999) {
          const dx = mx - (r.left + r.width / 2);
          const dy = my - (r.top + r.height / 2);
          const d = Math.hypot(dx, dy) || 1;
          const k = Math.min(1, d / 120) * GAZE_MAX;
          tx = (dx / d) * k;
          ty = (dy / d) * k;
        }
        c.x += (tx - c.x) * GAZE_EASE;
        c.y += (ty - c.y) * GAZE_EASE;
        c.gaze.style.transform = `translate(${c.x}px,${c.y}px)`;
      });

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(introRaf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  return null;
}
