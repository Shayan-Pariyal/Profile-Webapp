import { milestones } from "../lib/siteContent";
import { SectionLabel } from "./SectionLabel";

export function TimelineSection() {
  return (
    <section className="section milestones-section" id="milestones">
      <div className="section-header">
        <SectionLabel number="02">Selected milestones</SectionLabel>

        <div className="section-heading-row">
          <h2>
            The path
            <br />
            <em>so far.</em>
          </h2>
          <p>
            A concise record of academic development and major transitions.
            Project details are presented in the Work section.
          </p>
        </div>
      </div>

      <div className="timeline">
        {milestones.map((milestone, index) => (
          <article
            className={`timeline-item ${milestone.planned ? "timeline-planned" : ""}`}
            key={`${milestone.period}-${milestone.date}`}
          >
            <div className="timeline-marker">
              {String(index + 1).padStart(2, "0")}
            </div>

            <div className="timeline-content">
              <div className="timeline-meta">
                <span>{milestone.period}</span>
                <span>{milestone.date}</span>
              </div>

              <h3>{milestone.title}</h3>

              <ul>
                {milestone.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
