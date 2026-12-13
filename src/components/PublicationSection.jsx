import { PUBLICATION, passReferences } from "../lib/siteContent";
import { systemModelImage } from "../lib/assets";
import { SectionLabel } from "./SectionLabel";
import { ZoomableImage } from "./ImagePopup";
import { NCCPhotoReel } from "./NCCPhotoReel";

export function PassSystemDiagram() {
  return (
    <div className="pass-diagram">
      <div className="diagram-topline">
        <span>SYSTEM MODEL</span>
        <span>{PUBLICATION.figureTag}</span>
      </div>

      {systemModelImage ? (
        <ZoomableImage
          src={systemModelImage}
          alt="System model from the paper"
          className="pass-figure"
        />
      ) : (
        <div className="pass-figure-empty">
          Add your figure as <code>src/assets/publication/system-model.png</code>
        </div>
      )}

      <div className="diagram-caption">
        <span>{PUBLICATION.figureCaption}</span>
        <span>Click to enlarge</span>
      </div>
    </div>
  );
}

export function PublicationSection() {
  return (
    <section className="section publication-section" id="publication">
      <div className="section-header">
        <SectionLabel number="03">Publication</SectionLabel>

        <div className="section-heading-row">
          <h2>
            {PUBLICATION.heading.line}
            <br />
            <em>{PUBLICATION.heading.emphasis}</em>
          </h2>
          <p>{PUBLICATION.blurb}</p>
        </div>
      </div>

      <article className="publication-feature">
        <div className="publication-topline">
          <span>{PUBLICATION.topLeft}</span>
          <span className="publication-status">{PUBLICATION.status}</span>
        </div>

        <h3>{PUBLICATION.title}</h3>

        <p className="publication-authors">{PUBLICATION.authors}</p>
        <p className="publication-venue">{PUBLICATION.venue}</p>

        <div className="publication-copy-grid">
          <div>
            <span className="micro-label">RESEARCH CONTEXT</span>
            <p>{PUBLICATION.context}</p>
          </div>

          <div>
            <span className="micro-label">METHOD</span>
            <p>{PUBLICATION.method}</p>
          </div>
        </div>

        <PassSystemDiagram />

        <div className="publication-results">
          <div className="results-heading">
            <span>{PUBLICATION.resultsHeading[0]}</span>
            <span>{PUBLICATION.resultsHeading[1]}</span>
          </div>

          <div className="results-grid">
            {PUBLICATION.results.map((item) => (
              <div key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="publication-bottom">
          {PUBLICATION.bottom.map((item) => (
            <div key={item.label}>
              <span className="micro-label">{item.label}</span>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </article>

      <div className="ncc-research">
        <div className="ncc-heading">
          <div>
            <span className="micro-label">CONFERENCE</span>
            <h3>{PUBLICATION.conference.name}</h3>
            <p>{PUBLICATION.conference.place}</p>
          </div>
          <span className="ncc-heading-note">Conference reel</span>
        </div>

        <NCCPhotoReel />
      </div>

      <div className="pass-references">
        <div className="references-heading">
          <span className="micro-label">RELATED / PIONEERING WORKS</span>
          <p>{PUBLICATION.referencesNote}</p>
        </div>

        {passReferences.map((reference) => (
          <a
            className="reference-item"
            key={reference.number}
            href={reference.url}
            target="_blank"
            rel="noreferrer"
          >
            <span>{reference.number}</span>
            <div>
              <h4>{reference.title}</h4>
              <p>{reference.authors}</p>
              <small>{reference.venue}</small>
            </div>
            <span className="reference-arrow">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}
