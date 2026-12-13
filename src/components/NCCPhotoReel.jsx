import { useEffect, useState } from "react";
import { nccPhotos } from "../lib/assets";

/* NCC gallery: autoplay + hover pause + manual controls */

export function NCCPhotoReel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || nccPhotos.length <= 1) return undefined;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % nccPhotos.length);
    }, 2000);

    return () => window.clearInterval(interval);
  }, [paused]);

  const move = (direction) => {
    setActiveIndex(
      (current) =>
        (current + direction + nccPhotos.length) % nccPhotos.length
    );
  };

  if (nccPhotos.length === 0) {
    return (
      <div className="ncc-empty">
        <p>No NCC images detected yet.</p>
        <small>
          Place image files in <code>src/assests/ncc/</code>.
        </small>
      </div>
    );
  }

  return (
    <div
      className="ncc-reel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="ncc-reel-frame">
        {nccPhotos.map((photo, index) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={`Conference photo ${index + 1}`}
            className={`ncc-reel-image ${index === activeIndex ? "active" : ""}`}
            loading={index === activeIndex ? "eager" : "lazy"}
          />
        ))}

        <div className="ncc-reel-overlay">
          <span>
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(nccPhotos.length).padStart(2, "0")}
          </span>
          <span>{paused ? "PAUSED" : "AUTO-ROTATING"}</span>
        </div>

        <div className="ncc-reel-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous NCC photo">
            ←
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next NCC photo">
            →
          </button>
        </div>
      </div>

      <div className="ncc-reel-footer">
        <span>{nccPhotos[activeIndex].name}</span>
        <span>Hover to pause</span>
      </div>
    </div>
  );
}
