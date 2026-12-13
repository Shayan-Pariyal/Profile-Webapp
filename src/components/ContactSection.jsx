import { PROFILE } from "../lib/siteContent";
import { SectionLabel } from "./SectionLabel";

export function ContactSection() {
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-inner">
        <SectionLabel number="07">Contact</SectionLabel>

        <h2>
          Have a question,
          <br />
          idea, or <em>collaboration?</em>
        </h2>

        <p>
          Open to research conversations, opportunities, and collaborations
          across intelligent systems.
        </p>

        <a className="button-primary" href={`mailto:${PROFILE.email}`}>
          Email me <span>↗</span>
        </a>

        <div className="contact-meta">
          <span>{PROFILE.location.toUpperCase()}</span>
          <span>{PROFILE.degree.toUpperCase()}</span>
          <span>{PROFILE.email}</span>
        </div>
      </div>
    </section>
  );
}
