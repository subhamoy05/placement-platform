import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function CTASection({ isAuthenticated }) {
  return (
    <section className="pp-section">
      <div className="pp-container">
        <div className="pp-cta-box pp-reveal">
          <h2 className="pp-cta-title">
            Your Next Opportunity Starts With Preparation.
          </h2>
          <p className="pp-cta-desc">
            Build your skills, improve your confidence, and get ready for your
            next big opportunity.
          </p>
          <Link
            to={isAuthenticated ? "/dashboard" : "/register"}
            className="pp-btn pp-btn-primary pp-btn-lg"
          >
            <span>Start Your Journey</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
