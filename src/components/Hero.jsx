import { PROFILE } from "../lib/siteContent";
import { profileImage } from "../lib/assets";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <div className="hero-eyebrow">
          <span className="hero-dot" />
          {PROFILE.eyebrow[0]}
          <span className="eyebrow-divider">·</span>
          {PROFILE.eyebrow[1]}
        </div>

        <h1 className="hero-title">
          {PROFILE.heroTitle.line1}
          <br />
          <em>{PROFILE.heroTitle.emphasis}</em>
          {PROFILE.heroTitle.rest}
          <br />
          {PROFILE.heroTitle.line3}
        </h1>

        <p className="hero-description">{PROFILE.description}</p>

        <div className="hero-actions">
          <a className="button-primary" href="#work">
            Explore my work <span>↘</span>
          </a>
          <a className="button-text" href="#publication">
            View publication <span>↗</span>
          </a>
        </div>
      </div>

      <aside className="profile-panel">
        <div className="profile-photo-frame">
          {profileImage ? (
            <img
              src={profileImage}
              alt={`Portrait of ${PROFILE.name}`}
              className="profile-photo"
            />
          ) : (
            <div className="profile-placeholder">
              Add <code>src/assets/profile.jpeg</code>
            </div>
          )}
          <span className="profile-photo-label">PROFILE / 01</span>
        </div>

        <div className="profile-details">
          <h2>{PROFILE.name}</h2>
          <p>{PROFILE.degree}</p>
          <p>{PROFILE.university}</p>
          <p>{PROFILE.location}</p>

          <div className="profile-links">
            <a href={PROFILE.links.scholar} target="_blank" rel="noreferrer">
              Scholar ↗
            </a>
            <a href={PROFILE.links.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </div>
      </aside>

      <div className="hero-bottom">
        <span>{PROFILE.bottomLeft}</span>
        <span>{PROFILE.bottomRight}</span>
      </div>
    </section>
  );
}
