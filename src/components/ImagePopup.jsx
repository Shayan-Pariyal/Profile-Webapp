import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/* Click an image -> a popup window opens on the same page.
   Inside: zoom in/out, fullscreen toggle, close (or Esc / click outside). */

export function ImagePopup({ src, alt, onClose }) {
  const panelRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape" && !document.fullscreenElement) onClose();
    };
    const onFsChange = () =>
      setIsFullscreen(document.fullscreenElement === panelRef.current);

    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFsChange);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFsChange);
      document.body.style.overflow = previous;
      if (document.fullscreenElement) document.exitFullscreen?.();
    };
  }, [onClose]);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else {
      panelRef.current?.requestFullscreen?.();
    }
  };

  const zoom = (delta) =>
    setScale((value) => Math.min(4, Math.max(1, +(value + delta).toFixed(2))));

  return (
    <div className="popup-backdrop" onClick={onClose}>
      <div
        className={`popup ${isFullscreen ? "popup-fullscreen" : ""}`}
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={alt}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="popup-bar">
          <span className="popup-title">{alt}</span>

          <div className="popup-actions">
            <button type="button" onClick={() => zoom(-0.5)} disabled={scale <= 1} aria-label="Zoom out">
              −
            </button>
            <span className="popup-zoom">{Math.round(scale * 100)}%</span>
            <button type="button" onClick={() => zoom(0.5)} disabled={scale >= 4} aria-label="Zoom in">
              +
            </button>
            <button type="button" onClick={toggleFullscreen} aria-label="Toggle full screen">
              {isFullscreen ? "Exit full screen" : "Full screen ⛶"}
            </button>
            <button type="button" onClick={onClose} aria-label="Close">
              ×
            </button>
          </div>
        </div>

        <div className="popup-body">
          <img
            src={src}
            alt={alt}
            className="popup-image"
            style={scale > 1 ? { width: `${scale * 100}%`, maxWidth: "none", maxHeight: "none" } : undefined}
            onClick={() => setScale((value) => (value > 1 ? 1 : 2))}
          />
        </div>
      </div>
    </div>
  );
}

export function ZoomableImage({ src, alt, className, ...rest }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="zoomable"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge: ${alt}`}
      >
        <img src={src} alt={alt} className={className} {...rest} />
        <span className="zoomable-badge" aria-hidden="true">
          ⤢ ENLARGE
        </span>
      </button>

      {open &&
        createPortal(
          <ImagePopup src={src} alt={alt} onClose={() => setOpen(false)} />,
          document.body
        )}
    </>
  );
}
