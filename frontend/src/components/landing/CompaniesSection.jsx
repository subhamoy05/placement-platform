const COMPANIES = [
  { name: "Google", track: "SWE / Core DSA" },
  { name: "Microsoft", track: "SDE / Problem Solving" },
  { name: "Amazon", track: "SDE / Leadership & DSA" },
  { name: "Atlassian", track: "Graduate SWE" },
  { name: "Uber", track: "Backend & Algorithms" },
  { name: "Adobe", track: "MTS / CS Fundamentals" },
];

export default function CompaniesSection() {
  return (
    <section className="pp-section pp-section-alt" id="companies">
      <div className="pp-container">
        <div className="pp-section-header pp-reveal">
          <div className="pp-eyebrow">Company-Specific Tracks</div>
          <h2 className="pp-section-title">
            Prepare for Hiring Patterns Across Top Tech Teams
          </h2>
          <p className="pp-section-subtitle">
            Structured practice inspired by common technical interview formats.
            PlacementPrep is an independent preparation platform and is not
            affiliated with or endorsed by these companies.
          </p>
        </div>

        <div className="pp-companies-grid pp-reveal">
          {COMPANIES.map((company) => (
            <div key={company.name} className="pp-company-pill">
              <div className="pp-company-name">{company.name}</div>
              <div className="pp-company-meta">{company.track}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
