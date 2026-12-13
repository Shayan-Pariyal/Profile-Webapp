import { experiences } from "../lib/siteContent";
import { SectionLabel } from "./SectionLabel";

export function ExperienceSection() {
  return (
    <section className="section experience-section" id="experience">
      <div className="section-header">
        <SectionLabel number="04">Experience & community</SectionLabel>

        <div className="section-heading-row">
          <h2>
            Beyond the
            <br />
            <em>projects.</em>
          </h2>
          <p>
            Research groups, community work, and learning experiences
            alongside academic work.
          </p>
        </div>
      </div>

      <div className="experience-list">
        {experiences.map((experience) => (
          <article className="experience-item" key={experience.number}>
            <span className="experience-number">{experience.number}</span>

            <div className="experience-main">
              <h3>{experience.title}</h3>
              <p className="experience-role">{experience.role}</p>
              <p className="experience-description">{experience.description}</p>
            </div>

            <span className="experience-period">{experience.period}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
