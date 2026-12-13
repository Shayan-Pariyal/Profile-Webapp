import { useEffect, useState } from "react";
import { photos } from "../lib/assets";
import { SectionLabel } from "./SectionLabel";

export function LensSection() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (hovered || photos.length <= 1 || lightboxOpen) return undefined;

    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % photos.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, [hovered, lightboxOpen]);

  useEffect(() => {
    if (!lightboxOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowRight") {
        setIndex((current) => (current + 1) % photos.length);
      }
      if (event.key === "ArrowLeft") {
        setIndex((current) => (current - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen]);

  const move = (direction) => {
    setIndex(
      (current) => (current + direction + photos.length) % photos.length
    );
  };

  return (
    <section className="section lens-section" id="lens">
      <div className="section-header">
        <SectionLabel number="06">A personal collection</SectionLabel>

        <div className="section-heading-row">
          <h2>
            See the world
            <br />
            <em>through my lens</em>
          </h2>
          <p>
            A rotating collection of moments, places, and details.
          </p>
        </div>
      </div>

      {photos.length > 0 ? (
        <div
          className="lens-viewer"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className="lens-image-wrap">
            <button
              className="lens-image-button"
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open image in lightbox"
            >
              <img
                className="lens-image"
                src={photos[index].src}
                alt={photos[index].name}
              />
            </button>

            <div className="lens-overlay">
              <span>
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
              </span>
              <span>{hovered ? "PAUSED" : "AUTO ROTATION"}</span>
            </div>
          </div>

          <div className="lens-controls">
            <span className="lens-caption">{photos[index].name}</span>

            <div className="lens-buttons">
              <button
                className="lens-arrow"
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous image"
              >
                ←
              </button>
              <button
                className="lens-arrow"
                type="button"
                onClick={() => move(1)}
                aria-label="Next image"
              >
                →
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="lens-empty">
          Add your image collection to <code>src/assets/photos/</code>.
        </div>
      )}

      {lightboxOpen && photos.length > 0 && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
          >
            ×
          </button>

          <button
            type="button"
            className="lightbox-arrow lightbox-left"
            onClick={(event) => {
              event.stopPropagation();
              move(-1);
            }}
            aria-label="Previous photo"
          >
            ←
          </button>

          <img
            src={photos[index].src}
            alt={photos[index].name}
            onClick={(event) => event.stopPropagation()}
          />

          <button
            type="button"
            className="lightbox-arrow lightbox-right"
            onClick={(event) => {
              event.stopPropagation();
              move(1);
            }}
            aria-label="Next photo"
          >
            →
          </button>
        </div>
      )}
    </section>
  );
}
