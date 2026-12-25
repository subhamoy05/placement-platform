import { Link } from "react-router-dom";
import {
  Code2,
  Database,
  Mic,
  Building2,
  BarChart3,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const FEATURES = [
  {
    title: "DSA Practice",
    description:
      "Master arrays, trees, graphs, and dynamic programming through curated problem sets with clear difficulty progression and test cases.",
    icon: Code2,
    href: "/dsa",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
    alt: "Students collaborating together over code on laptops",
  },
  {
    title: "SQL Mastery",
    description:
      "Practice real-world analytical SQL queries covering joins, window functions, CTEs, and query optimization scenarios.",
    icon: Database,
    href: "/sql",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    alt: "Modern analytics charts and structured data displayed on a monitor",
  },
  {
    title: "Mock Interviews",
    description:
      "Experience realistic technical interview sessions modeled after actual engineering hiring rounds to build calm, structured communication.",
    icon: Mic,
    href: "/interview",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
    alt: "Mock interview discussion in a bright modern meeting room",
  },
  {
    title: "Company Preparation",
    description:
      "Prepare for company-specific hiring patterns with topic weightage breakdowns, past question themes, and focused revision lists.",
    icon: Building2,
    href: "/companies",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
    alt: "Contemporary corporate technology office environment",
  },
  {
    title: "Performance Analytics",
    description:
      "Understand your strengths and weaknesses across problem topics, speed, and consistency so every practice hour counts.",
    icon: BarChart3,
    href: "/progress",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    alt: "Laptop displaying performance analytics and progress tracking",
  },
  {
    title: "AI Interview Assistant",
    description:
      "Receive structured, personalized feedback on your problem-solving approach, edge cases, and areas to sharpen before interview day.",
    icon: Sparkles,
    href: "/interview",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
    alt: "Young developers reviewing feedback together in a modern workspace",
  },
];

export default function FeaturesSection() {
  return (
    <section className="pp-section pp-section-alt" id="features">
      <div className="pp-container">
        <div className="pp-section-header pp-reveal">
          <div className="pp-eyebrow">Platform Capabilities</div>
          <h2 className="pp-section-title">
            Everything You Need to Crack Your Dream Job
          </h2>
          <p className="pp-section-subtitle">
            One cohesive workspace built for serious technical preparation—no
            scattered tabs, no guesswork, just measurable progress.
          </p>
        </div>

        <div className="pp-features-grid">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="pp-feature-card pp-reveal">
                <div className="pp-feature-media">
                  <img src={feature.image} alt={feature.alt} loading="lazy" />
                </div>
                <div className="pp-feature-body">
                  <div className="pp-feature-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={2} />
                  </div>
                  <h3 className="pp-feature-title">{feature.title}</h3>
                  <p className="pp-feature-desc">{feature.description}</p>
                  <Link to={feature.href} className="pp-feature-link">
                    <span>Explore {feature.title}</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
