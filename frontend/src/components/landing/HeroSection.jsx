import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Compass } from "lucide-react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1100&q=85";

export default function HeroSection({ isAuthenticated }) {
  return (
    <section className="pp-hero" id="top">
      <div className="pp-container">
        <div className="pp-hero-grid">
          <div className="pp-hero-copy">
            <div className="pp-hero-badge">
              <span className="pp-hero-badge-dot" aria-hidden="true" />
              <span>AI-Powered Career Preparation Platform</span>
            </div>

            <h1 className="pp-hero-title">
              Your Dream Tech Career{" "}
              <span className="pp-hero-title-accent">Starts Here.</span>
            </h1>

            <p className="pp-hero-desc">
              Prepare smarter, practice harder, and become interview-ready with
              structured DSA challenges, SQL practice, mock interviews, and
              company-specific preparation.
            </p>

            <div className="pp-hero-cta">
              <Link
                to={isAuthenticated ? "/dashboard" : "/register"}
                className="pp-btn pp-btn-primary pp-btn-lg"
              >
                <span>{isAuthenticated ? "Open Dashboard" : "Start Practicing"}</span>
                <ArrowRight size={16} />
              </Link>
              <a href="#features" className="pp-btn pp-btn-secondary pp-btn-lg">
                <Compass size={16} />
                <span>Explore Platform</span>
              </a>
            </div>

            <div className="pp-hero-proof">
              <CheckCircle2 size={16} color="#bef264" />
              <span>Trusted by ambitious students preparing for top tech careers.</span>
            </div>
          </div>

          <div className="pp-hero-visual">
            <div className="pp-hero-photo-frame">
              <img
                src={HERO_IMAGE}
                alt="Software engineering student working on a laptop in a modern workspace"
                className="pp-hero-photo"
              />
              <div className="pp-hero-photo-overlay" aria-hidden="true" />
            </div>

            <div className="pp-float-card pp-float-readiness">
              <div className="pp-float-label">Placement Readiness</div>
              <div className="pp-float-value">
                <span>82%</span>
                <span className="pp-float-meta">Interview Ready</span>
              </div>
              <div className="pp-mini-bar">
                <div className="pp-mini-bar-fill" style={{ width: "82%" }} />
              </div>
            </div>

            <div className="pp-float-card pp-float-dsa">
              <div className="pp-float-label">DSA Progress</div>
              <div className="pp-float-value">
                <span>148</span>
                <span style={{ fontSize: 13, color: "#9ca8bd", fontWeight: 500 }}>
                  / 200 solved
                </span>
              </div>
              <div className="pp-mini-bar">
                <div className="pp-mini-bar-fill" style={{ width: "74%" }} />
              </div>
            </div>

            <div className="pp-float-card pp-float-interview">
              <div className="pp-float-label">Mock Interview</div>
              <div className="pp-float-value">
                <span>8.6</span>
                <span style={{ fontSize: 13, color: "#9ca8bd", fontWeight: 500 }}>
                  / 10 avg
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
