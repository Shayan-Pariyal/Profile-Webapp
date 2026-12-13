import { useState } from "react";
import { PROFILE } from "../lib/siteContent";

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Work", "#work"],
    ["Milestones", "#milestones"],
    ["Publication", "#publication"],
    ["Experience", "#experience"],
    ["Beyond", "#beyond"],
    ["Lens", "#lens"],
  ];

  return (
    <nav className="site-nav">
      <a className="brand" href="#top" aria-label="Back to top">
        {PROFILE.initials}<span>.</span>
      </a>

      <button
        className="nav-toggle"
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-label="Toggle navigation"
      >
        {menuOpen ? "Close" : "Menu"}
      </button>

      <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
        {links.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
      </div>

      <a className="nav-contact" href="#contact">
        Say hello ↗
      </a>
    </nav>
  );
}
