"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { projects } from "@/lib/site";

/*
 * Every motion effect on the page runs from this one requestAnimationFrame
 * loop. Sections are server-rendered and opt in through data attributes:
 *
 *   [data-mag]          hero letters: intro rise + magnetic push
 *   [data-sx]           horizontal drift on scroll (factor)
 *   [data-par]          pointer/scroll parallax (factor)
 *   [data-reveal-sec]   section whose [data-w] words light up on scroll
 *   [data-mq]           marquee line, scrolls with velocity skew
 *   [data-pv]           row that shows preview card N on hover
 *
 * All per-frame state lives in local variables, never React state.
 * Constants follow docs/design-handoff/README.md ("Interactions").
 */

const easeOutQuart = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export default function Effects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const previewInnerRef = useRef<HTMLDivElement>(null);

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

    if (desktopFx) root.classList.add("fx");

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
    const measureMarquees = () =>
      marquees.forEach((m) => {
        m.unit = (m.el.firstElementChild as HTMLElement | null)?.offsetWidth || 1;
      });
    measureMarquees();

    const canvas = canvasRef.current;
    const ctx = desktopFx ? canvas?.getContext("2d") : null;
    let dpr = window.devicePixelRatio || 1;
    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      if (canvas) {
        canvas.width = innerWidth * dpr;
        canvas.height = innerHeight * dpr;
      }
      measureMarquees();
    };
    resize();
    addEventListener("resize", resize);
    // Webfonts change marquee widths once they load.
    document.fonts?.ready.then(measureMarquees);

    let mx = -9999;
    let my = -9999;
    let cx = -9999;
    let cy = -9999;
    let seen = false;
    const trail: { x: number; y: number; a: number }[] = [];
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      mx = e.clientX;
      my = e.clientY;
      if (!seen) {
        // Start the dot under the pointer instead of flying in from off-screen.
        seen = true;
        cx = mx;
        cy = my;
      }
      if (desktopFx) {
        trail.push({ x: mx, y: my, a: 1 });
        if (trail.length > 70) trail.shift();
      }
    };
    addEventListener("pointermove", onMove, { passive: true });

    // Preview card
    let pvActive = -1;
    let px = 0;
    let py = 0;
    let pvTilt = 0;
    const pvImgs = previewInnerRef.current
      ? Array.from(previewInnerRef.current.querySelectorAll<HTMLElement>("[data-pv-img]"))
      : [];
    const rows = q("[data-pv]");
    const enter = (e: Event) => {
      pvActive = Number((e.currentTarget as HTMLElement).dataset.pv);
    };
    const leave = () => {
      pvActive = -1;
    };
    if (desktopFx) {
      rows.forEach((r) => {
        r.addEventListener("pointerenter", enter);
        r.addEventListener("pointerleave", leave);
      });
    }

    let sy = scrollY;
    let vel = 0;
    let lit = -1;
    let lastPv = -2;
    const t0 = performance.now();
    let raf = 0;

    const frame = () => {
      const now = performance.now();
      const y = scrollY;
      vel += (y - sy - vel) * 0.12;
      sy = y;
      const vh = innerHeight;

      // Cursor dot
      if (desktopFx && cursorRef.current) {
        cx += (mx - cx) * 0.25;
        cy += (my - cy) * 0.25;
        cursorRef.current.style.transform = `translate(${cx}px,${cy}px)`;
      }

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
            const R = 260;
            if (d < R) {
              const f = (1 - d / R) ** 2 * 100;
              tx = (dx / d) * f;
              ty = (dy / d) * f;
              tr = (dx / d) * f * 0.22;
            }
          }
          o.x += (tx - o.x) * 0.14;
          o.y += (ty - o.y) * 0.14;
          o.r += (tr - o.r) * 0.14;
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

      // Preview card
      const pv = previewRef.current;
      const pvIn = previewInnerRef.current;
      if (desktopFx && pv && pvIn) {
        const pw = pvIn.offsetWidth;
        const ph = pvIn.offsetHeight;
        const dx = mx - pw / 2 - px;
        px += dx * 0.12;
        py += (my - ph / 2 - py) * 0.12;
        pvTilt += (dx * 0.04 - pvTilt) * 0.2;
        pv.style.transform = `translate(${px}px,${py}px)`;
        const on = pvActive >= 0;
        pvIn.style.opacity = on ? "1" : "0";
        pvIn.style.transform = on
          ? `scale(1) rotate(${clamp(pvTilt, -8, 8)}deg)`
          : "scale(.7) rotate(-4deg)";
        if (pvActive !== lastPv) {
          pvImgs.forEach((im, i) => {
            im.style.opacity = i === pvActive ? "1" : "0";
          });
          lastPv = pvActive;
        }
      }

      // Dashed cursor trail
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, innerWidth, vh);
        if (trail.length > 1) {
          ctx.setLineDash([6, 8]);
          ctx.lineWidth = 1.5;
          for (let i = 1; i < trail.length; i++) {
            const a = trail[i - 1];
            const b = trail[i];
            b.a *= 0.965;
            ctx.strokeStyle = `rgba(255,255,255,${b.a})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
          while (trail.length && trail[0].a < 0.03) trail.shift();
        }
      }

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(introRaf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      rows.forEach((r) => {
        r.removeEventListener("pointerenter", enter);
        r.removeEventListener("pointerleave", leave);
      });
      root.classList.remove("fx");
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="fx-trail" aria-hidden="true" />
      <div ref={cursorRef} className="fx-cursor" aria-hidden="true" />
      <div ref={previewRef} className="fx-preview" aria-hidden="true">
        <div ref={previewInnerRef} className="fx-preview-inner">
          {projects.map((p) => (
            <div key={p.url} className="fx-preview-img" data-pv-img="">
              <Image src={p.image} alt="" fill sizes="380px" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
