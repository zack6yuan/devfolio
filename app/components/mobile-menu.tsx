"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { mailto, siteConfig } from "@/lib/site";

const links = [
  ["About", "#about"],
  ["Work", "#work"],
  ["Toolkit", "#toolkit"],
  ["Contact", "#contact"],
] as const;

// Full-screen menu for small screens (< 768px). The toggle stays fixed in the
// top-right corner and picks up a solid ink backing once the page scrolls.
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [floating, setFloating] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setFloating(scrollY > 60);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("menu-open");
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      // Keep focus inside the menu (toggle + panel links).
      const items = [
        toggleRef.current,
        ...panel.querySelectorAll<HTMLElement>("a, button"),
      ].filter(Boolean) as HTMLElement[];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (innerWidth >= 768) setOpen(false);
    };
    addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    return () => {
      root.classList.remove("menu-open");
      removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
    };
  }, [open]);

  // Close first, then scroll once the page is unlocked.
  const go = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      document.querySelector(hash)?.scrollIntoView();
      history.replaceState(null, "", hash);
    });
  };

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        data-floating={(floating && !open) || undefined}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{open ? "Close" : "Menu"}</span>
        <span className="menu-icon" aria-hidden="true" data-open={open || undefined}>
          <i />
          <i />
        </span>
      </button>

      <div
        ref={panelRef}
        id="mobile-menu"
        className="menu-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-open={open || undefined}
        inert={!open}
      >
        <a href="#top" className="signature menu-sig" onClick={(e) => go(e, "#top")}>
          Zack Yuan
        </a>

        <nav className="menu-links" aria-label="Mobile">
          {links.map(([label, href], i) => (
            <a
              key={href}
              href={href}
              onClick={(e) => go(e, href)}
              style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }}
            >
              <span className="menu-num">{String(i + 1).padStart(2, "0")}</span>
              {label}
            </a>
          ))}
        </nav>

        <div className="menu-foot">
          <a href={mailto} className="btn-light">
            Get in touch
          </a>
          <div className="menu-social">
            <a href={siteConfig.github} target="_blank" rel="noopener">
              GitHub ↗
            </a>
            <a href={siteConfig.linkedin} target="_blank" rel="noopener">
              LinkedIn ↗
            </a>
          </div>
          <span className="menu-email">{siteConfig.email}</span>
        </div>
      </div>
    </>
  );
}
