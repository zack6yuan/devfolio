import { resumeUrl } from "@/lib/site";

const headline = "I turn bold ideas into real, working products.";

const experience = [
  {
    kind: "Experience",
    name: "Leadline Performance Marketing",
    href: "https://leadlinemarketing.com",
    when: "Feb 2026 – Present",
    sub: "Web Developer · Custom client sites, WordPress, Claude Code & AI workflows",
  },
  {
    kind: "Education",
    name: "Atlas School",
    href: "https://atlasschool.com",
    when: "20 months",
    sub: "Computer Science & Full-Stack Web Development",
  },
];

export default function About() {
  return (
    <section id="about" className="about two-col" data-reveal-sec="">
      <h2 className="h2">
        {headline.split(" ").map((w, i) => (
          <span key={i}>
            {i > 0 && " "}
            <span data-w="">{w}</span>
          </span>
        ))}
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 56, minWidth: 0 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <span className="label">(About)</span>
          <p className="lede">
            I&rsquo;m a full-stack web developer in Tulsa, Oklahoma. Professionally, I build
            custom client sites and WordPress builds, powered by Claude Code and AI
            workflows.{" "}
            <span className="quiet">
              Front-end development is my passion, and on my own time I build with React,
              Next.js, and TypeScript.
            </span>
          </p>
        </div>

        <div className="xp">
          {experience.map((x) => (
            <div key={x.kind} className="xp-row">
              <span className="xp-kind">{x.kind}</span>
              <span className="xp-name">
                <a href={x.href} target="_blank" rel="noopener">
                  {x.name} ↗
                </a>
              </span>
              <span className="xp-when">{x.when}</span>
              <span className="xp-sub">{x.sub}</span>
            </div>
          ))}
        </div>

        <a href={resumeUrl} download className="resume-link caps">
          Download résumé ↓
        </a>
      </div>
    </section>
  );
}
