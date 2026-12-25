import { Link } from "react-router-dom";
import { Terminal, Mail } from "lucide-react";

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function XSocialIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4l16 16M20 4 4 20" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="pp-footer">
      <div className="pp-container">
        <div className="pp-footer-grid">
          <div>
            <Link to="/" className="pp-brand" aria-label="PlacementPrep Home">
              <span className="pp-brand-mark" aria-hidden="true">
                <Terminal size={16} strokeWidth={2.4} />
              </span>
              <span>PlacementPrep</span>
            </Link>
            <p className="pp-footer-desc">
              A focused, modern EdTech platform helping students build real
              engineering problem-solving skills and become interview-ready.
            </p>
          </div>

          <div>
            <h3 className="pp-footer-heading">Platform</h3>
            <ul className="pp-footer-list">
              <li><a href="#features">Features</a></li>
              <li><Link to="/dsa">Practice</Link></li>
              <li><Link to="/sql">SQL Practice</Link></li>
              <li><Link to="/companies">Companies</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="pp-footer-heading">Company</h3>
            <ul className="pp-footer-list">
              <li><a href="#top">About Us</a></li>
              <li><a href="#readiness">How It Works</a></li>
              <li><a href="mailto:hello@placementprep.in">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="pp-footer-heading">Legal</h3>
            <ul className="pp-footer-list">
              <li><a href="#top">Privacy Policy</a></li>
              <li><a href="#top">Terms &amp; Conditions</a></li>
            </ul>
          </div>
        </div>

        <div className="pp-footer-bottom">
          <div>© {new Date().getFullYear()} PlacementPrep. All rights reserved.</div>
          <div className="pp-social-links" aria-label="Social media links">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
              <XSocialIcon />
            </a>
            <a href="mailto:hello@placementprep.in" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
