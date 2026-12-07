import { projects } from "@/lib/site";

// Enough repeats to cover ultra-wide screens at the smallest marquee size.
const REPEATS = 6;

export default function Work() {
  return (
    <section id="work" className="work">
      <div className="work-head">
        <span className="label">(Work)</span>
        <h2 className="h2">
          Selected work<span className="period">.</span>
        </h2>
      </div>

      <div>
        {projects.map((p, i) => (
          <a
            key={p.url}
            href={p.url}
            target="_blank"
            rel="noopener"
            className="project"
            data-pv={i}
            aria-label={`${p.name}: ${p.blurb} (${p.host}, opens in a new tab)`}
          >
            <div className="marquee" data-mq="" data-dir="-1" aria-hidden="true">
              {Array.from({ length: REPEATS }, (_, k) => (
                <span key={k}>{p.category} ✦</span>
              ))}
            </div>
            <div className="project-meta caps" aria-hidden="true">
              <span>
                {p.name} · {p.blurb}
              </span>
              <span>{p.host} ↗</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
