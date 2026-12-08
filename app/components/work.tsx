import { projects } from "@/lib/site";
import Critter from "./critter";

// Enough repeats to cover ultra-wide screens at the smallest marquee size.
const REPEATS = 6;

// Each row is a native <details>: the summary keeps the marquee + meta line,
// and opening it reveals a short case study. No client JS needed.
export default function Work() {
  return (
    <section id="work" className="work">
      <div className="work-head">
        <span className="label">(Work)</span>
        <h2 className="h2">
          Selected work<span className="period">.</span>
        </h2>
      </div>

      <div className="work-list">
        <div className="critter-peek" aria-hidden="true">
          <Critter shape="blob" />
        </div>
        {projects.map((p) => (
          <details key={p.url} className="project">
            <summary className="project-summary">
              <span className="sr-only">
                {p.name} case study: {p.blurb}
              </span>
              <span className="marquee" data-mq="" data-dir="-1" aria-hidden="true">
                {Array.from({ length: REPEATS }, (_, k) => (
                  <span key={k}>{p.category} ✦</span>
                ))}
              </span>
              <span className="project-meta caps" aria-hidden="true">
                <span>
                  {p.name} · {p.blurb}
                </span>
                <span className="project-toggle">
                  Case study <span className="project-toggle-icon">+</span>
                </span>
              </span>
            </summary>

            <div className="case">
              <div className="case-block">
                <span className="case-label">Challenge</span>
                <p>{p.challenge}</p>
              </div>
              <div className="case-block">
                <span className="case-label">What I built</span>
                <p>{p.built}</p>
              </div>
              <div className="case-block">
                <span className="case-label">Stack</span>
                <ul className="case-stack">
                  {p.stack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener"
                  className="case-link caps"
                  aria-label={`Visit ${p.host} (opens in a new tab)`}
                >
                  {p.host} ↗
                </a>
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
