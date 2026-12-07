import { mailto, siteConfig } from "@/lib/site";
import LocalTime from "./local-time";

const navigate = [
  ["About", "#about"],
  ["Work", "#work"],
  ["Toolkit", "#toolkit"],
  ["Contact", "#contact"],
] as const;

export default function Footer() {
  return (
    <footer className="footer" data-theme="dark">
      <div className="footer-top">
        <div className="footer-brand">
          <a href="#top" className="signature fade-link" aria-label="Zack Yuan, back to top">
            Zack Yuan
          </a>
          <p>
            Full Stack Web Developer building custom sites, WordPress builds and front-end
            experiences.
          </p>
        </div>

        <nav className="footer-col" aria-labelledby="ft-nav">
          <h3 id="ft-nav">Navigate</h3>
          {navigate.map(([label, href]) => (
            <a key={href} href={href} className="fade-link">
              {label}
            </a>
          ))}
        </nav>

        <div className="footer-col">
          <h3>Connect</h3>
          <a href={mailto} className="fade-link">
            Email
          </a>
          <a href={siteConfig.github} target="_blank" rel="noopener" className="fade-link">
            GitHub ↗
          </a>
          <a href={siteConfig.linkedin} target="_blank" rel="noopener" className="fade-link">
            LinkedIn ↗
          </a>
        </div>

        <div className="footer-col">
          <h3>Based in</h3>
          <span>Tulsa, OK</span>
          <LocalTime />
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Zack Yuan. All rights reserved.</span>
        <a href="#top" className="fade-link">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
