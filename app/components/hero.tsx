import Image from "next/image";
import type { CSSProperties } from "react";
import { mailto, siteConfig } from "@/lib/site";
import MobileMenu from "./mobile-menu";

type Line = { dir: "v" | "h"; at: string; inner?: boolean };

// Drawn in this order so the intro stagger (90ms per line) matches the reference.
const lines: Line[] = [
  { dir: "v", at: "10%" },
  { dir: "v", at: "90%" },
  { dir: "h", at: "30%" },
  { dir: "h", at: "64%" },
  { dir: "v", at: "36.67%", inner: true },
  { dir: "v", at: "63.33%", inner: true },
];

const marks: [string, string, boolean?][] = [
  ["10%", "30%"],
  ["90%", "30%"],
  ["10%", "64%"],
  ["90%", "64%"],
  ["36.67%", "30%", true],
  ["63.33%", "30%", true],
  ["10%", "96%"],
  ["90%", "96%"],
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function Letters({ word }: { word: string }) {
  return (
    <span aria-hidden="true">
      {[...word].map((ch, i) => (
        <span key={i} data-mag="">
          {ch}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section id="top" className="hero" data-theme="dark">
      <div className="hero-grid" aria-hidden="true">
        {lines.map((l, i) => (
          <div
            key={i}
            className={`${l.dir === "v" ? "gl-v" : "gl-h"}${l.inner ? " gl-inner" : ""}`}
            style={
              {
                [l.dir === "v" ? "left" : "top"]: l.at,
                "--i": i,
              } as CSSProperties
            }
          />
        ))}
        {marks.map(([left, top, inner], i) => (
          <span key={i} className={inner ? "gm gm-inner" : "gm"} style={{ left, top }}>
            +
          </span>
        ))}
      </div>

      <header className="hero-header" data-in="" style={delay(200)}>
        <a href="#top" className="signature" aria-label="Zack Yuan, back to top">
          Zack Yuan
        </a>
        <nav className="hero-nav desk-only" aria-label="Primary">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href={mailto} className="btn-light desk-only">
          Let&rsquo;s talk
        </a>
      </header>
      <MobileMenu />

      <div className="hero-portrait-wrap" data-in="" style={delay(500)}>
        <div className="hero-portrait" data-par="0.015">
          <Image
            src="/images/portrait-cutout.webp"
            alt="Portrait of Zack Yuan"
            fill
            priority
            sizes="(max-width: 767px) 100vw, min(56vw, 760px)"
          />
        </div>
      </div>

      <div className="hero-id">
        <p className="hero-title" data-in="" style={{ ...delay(1100), margin: 0 }}>
          <span className="rule" aria-hidden="true" />
          <span>Full Stack Web Developer</span>
          <span style={{ color: "#7A766F" }}>Tulsa, OK</span>
        </p>
        <h1 className="hero-name" data-sx="-0.6">
          <span className="sr-only">{siteConfig.name}</span>
          <Letters word="zack" />
          <Letters word="yuan" />
        </h1>
      </div>

      <a
        href={mailto}
        className="hero-cta"
        data-in=""
        data-par="-0.02"
        style={delay(1300)}
      >
        <span className="hero-cta-text">
          <strong>Let&rsquo;s talk</strong>
          <span>{siteConfig.email}</span>
        </span>
        <span className="hero-cta-circle" aria-hidden="true">
          ↗
        </span>
      </a>
    </section>
  );
}
