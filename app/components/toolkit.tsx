import { toolkit } from "@/lib/site";

export default function Toolkit() {
  return (
    <section id="toolkit" className="toolkit two-col">
      {/* Not sticky on purpose: sticky overlapped the list in one-column layout. */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <span className="label">(Toolkit)</span>
        <h2 className="h2">
          What I build with<span className="period">.</span>
        </h2>
        <p className="tk-sub">
          Trained in traditional software development, I know how the code works from the ground
          up. At work and on my own projects, AI-accelerated workflows just help me ship it faster.
        </p>
      </div>

      <ol className="tk-list">
        {toolkit.map((group, i) => (
          <li key={group.name} className="tk-row">
            <div className="tk-cat">
              <span className="tk-num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="tk-name" style={{ margin: 0 }}>
                {group.name}
              </h3>
              <span className="tk-note">{group.note}</span>
            </div>
            <ul className="chips">
              {group.tools.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
