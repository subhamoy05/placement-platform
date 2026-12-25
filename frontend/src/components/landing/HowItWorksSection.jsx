const STEPS = [
  {
    number: "01",
    title: "Assess Your Skills",
    description:
      "Start with structured diagnostics across DSA, SQL, and core fundamentals to see exactly where you stand today.",
  },
  {
    number: "02",
    title: "Practice and Improve",
    description:
      "Follow focused daily problem sets, track weak topics, and reinforce concepts with real-world SQL queries and timed tests.",
  },
  {
    number: "03",
    title: "Become Interview Ready",
    description:
      "Simulate technical mock interviews, review personalized feedback, and walk into placement season with real confidence.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="pp-section" id="readiness">
      <div className="pp-container">
        <div className="pp-section-header pp-reveal">
          <div className="pp-eyebrow">How It Works</div>
          <h2 className="pp-section-title">
            A Clear Three-Step Path to Readiness
          </h2>
          <p className="pp-section-subtitle">
            Structured momentum designed to take you from inconsistent practice
            to confident interview performance.
          </p>
        </div>

        <div className="pp-timeline">
          {STEPS.map((step) => (
            <div key={step.number} className="pp-step pp-reveal">
              <div className="pp-step-num">{step.number}</div>
              <h3 className="pp-step-title">{step.title}</h3>
              <p className="pp-step-desc">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
