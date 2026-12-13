import { useMemo } from "react";
import { categories, projects } from "../lib/siteContent";
import { matchProjectImage } from "../lib/assets";
import { SectionLabel } from "./SectionLabel";
import { ZoomableImage } from "./ImagePopup";

export function ProjectVisual({ project, kind }) {
  const isSystem = kind === "system";

  const image = useMemo(
    () => matchProjectImage(project, kind),
    [project, kind]
  );

  return (
    <div className={`project-visual project-visual-${kind}`}>
      <div className="project-visual-label">
        <span>{isSystem ? "01 / SYSTEM" : "02 / RESULTS"}</span>
        <span>{isSystem ? "ARCHITECTURE" : "EVALUATION"}</span>
      </div>

      {image ? (
        <ZoomableImage
          src={image}
          alt={`${project.title} — ${isSystem ? "system diagram" : "results and evaluation"}`}
          loading="lazy"
        />
      ) : (
        <div className="project-visual-placeholder">
          <span className="placeholder-mark">＋</span>
          <p>{isSystem ? "System diagram" : "Results / evaluation"}</p>
          <small>
            Add <code>{project.id}-{kind}.png</code> to{" "}
            <code>src/assets/projects/</code>
          </small>
        </div>
      )}
    </div>
  );
}

export function WorkCard({ project }) {
  return (
    <article className={`work-card ${project.featured ? "featured" : "compact"}`}>
      <div className="work-card-header">
        <span className="work-number">{project.number}</span>
        <span className="work-period">{project.period}</span>
      </div>

      <div className="work-card-title">
        <p className="work-subtitle">{project.subtitle}</p>
        <h3>{project.title}</h3>
      </div>

      <p className="work-description">{project.description}</p>

      <div className="stack-list">
        {project.stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <div className="project-visuals">
        <ProjectVisual project={project} kind="system" />
        <ProjectVisual project={project} kind="result" />
      </div>
    </article>
  );
}

export function WorkSection() {
  return (
    <section className="section work-section" id="work">
      <div className="section-header">
        <SectionLabel number="01">Selected work</SectionLabel>

        <div className="section-heading-row">
          <h2>
            Research meets
            <br />
            <em>implementation.</em>
          </h2>
          <p>
            Selected projects across intelligent systems, computational
            research, and software infrastructure.
          </p>
        </div>
      </div>

      {categories.map((category, categoryIndex) => {
        const items = projects.filter((project) => project.category === category);

        return (
          <div className="work-category" key={category}>
            <div className="category-heading">
              <span>0{categoryIndex + 1}</span>
              <h3>{category}</h3>
            </div>

            <div className="work-grid">
              {items.map((project) => (
                <WorkCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
