"use client";

import { useEffect, useRef, useState } from "react";
import { mailto } from "@/lib/site";

const links = [
  ["About", "#about"],
  ["Work", "#work"],
  ["Toolkit", "#toolkit"],
  ["Contact", "#contact"],
] as const;

type Theme = "dark" | "light";

/*
 * Frosted-glass bar that floats at the top once the hero header has scrolled
 * out of view. It turns dark over [data-theme="dark"] sections (hero, contact,
 * footer) and light over the paper ones. Both states are mirrored onto <html>
 * as data-nav-shown / data-nav-theme so the fixed mobile Menu toggle, which
 * sits on top of the bar, can match it.
 */
export default function GlassNav() {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark");

  // Show once the hero header leaves the viewport.
  useEffect(() => {
    const target = document.querySelector(".hero-header");
    if (!target) return;
    const io = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting));
    io.observe(target);
    return () => io.disconnect();
  }, []);

  // Pick the theme from the section under the bar's vertical centre.
  useEffect(() => {
    const dark = Array.from(document.querySelectorAll<HTMLElement>('[data-theme="dark"]')).filter(
      (el) => el !== ref.current,
    );
    let raf = 0;
    const update = () => {
      raf = 0;
      const bar = ref.current?.getBoundingClientRect();
      const y = bar ? bar.top + bar.height / 2 : 44;
      setTheme(
        dark.some((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= y && r.bottom >= y;
        })
          ? "dark"
          : "light",
      );
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    schedule();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.toggleAttribute("data-nav-shown", shown);
    root.dataset.navTheme = theme;
  }, [shown, theme]);

  return (
    <header
      ref={ref}
      className="glass-nav"
      data-shown={shown || undefined}
      data-theme={theme}
      inert={!shown}
    >
      <a href="#top" className="signature" aria-label="Zack Yuan, back to top">
        Zack Yuan
      </a>
      <nav aria-label="Sections">
        {links.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a href={mailto} className="btn-light glass-cta">
        Let&rsquo;s talk
      </a>
    </header>
  );
}
