import { beyond } from "../lib/siteContent";
import { SectionLabel } from "./SectionLabel";

export function BeyondSection() {
  return (
    <section className="section beyond-section" id="beyond">
      <div className="section-header">
        <SectionLabel number="05">Beyond computing</SectionLabel>

        <div className="section-heading-row">
          <h2>
            Other things
            <br />
            <em>that matter.</em>
          </h2>
          <p>
            Interests outside my academic work, kept as interests—not
            résumé bullet points.
          </p>
        </div>
      </div>

      <div className="beyond-grid">
        {beyond.map((item, index) => (
          <article key={item.title}>
            <span className="beyond-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
