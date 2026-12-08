import { mailto } from "@/lib/site";
import ContactForm from "./contact-form";
import Critter from "./critter";

export default function Contact() {
  return (
    <section id="contact" className="contact" data-theme="dark">
      <div className="contact-grid">
        <ContactForm />
        <div className="contact-copy">
          <span className="label">(Contact)</span>
          <a href={mailto} className="lets-talk">
            Let&rsquo;s talk
            <Critter shape="dot" className="critter-period" />
          </a>
          <p>
            I&rsquo;m not actively looking for a new role right now, but I&rsquo;m always open to
            new ideas and collaboration.{" "}
            <span>Based in Tulsa. Reach out, and let&rsquo;s see where it goes.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
