import { PROFILE } from "../lib/siteContent";

export function Footer() {
  return (
    <footer className="footer">
      <a className="brand" href="#top">
        {PROFILE.initials}<span>.</span>
      </a>

      <span>© {new Date().getFullYear()} {PROFILE.name}</span>

      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
