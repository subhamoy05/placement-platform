import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Menu, X, Terminal } from "lucide-react";

const NAV_ITEMS = [
  { id: "features", label: "Features", href: "#features" },
  { id: "playground", label: "Playground", href: "#playground" },
  { id: "analytics", label: "Analytics", href: "#analytics" },
  { id: "companies", label: "Companies", href: "#companies" },
  { id: "readiness", label: "Readiness", href: "#readiness" },
];

export default function Navbar({ isAuthenticated }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("features");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 180) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`pp-nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="pp-nav-inner">
          <Link to="/" className="pp-brand" aria-label="PlacementPrep Home">
            <span className="pp-brand-mark" aria-hidden="true">
              <Terminal size={16} strokeWidth={2.4} />
            </span>
            <span>PlacementPrep</span>
            <span className="pp-brand-badge">PRO</span>
          </Link>

          <nav className="pp-nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`pp-nav-link ${activeSection === item.id ? "is-active" : ""}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pp-nav-actions">
            {isAuthenticated ? (
              <Link to="/dashboard" className="pp-btn pp-btn-primary">
                <span>Dashboard</span>
                <ArrowRight size={15} />
              </Link>
            ) : (
              <>
                <Link to="/login" className="pp-btn pp-btn-ghost">
                  Sign In
                </Link>
                <Link to="/register" className="pp-btn pp-btn-primary">
                  <span>Get Started</span>
                  <ArrowRight size={15} />
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="pp-mobile-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <div className={`pp-mobile-menu ${mobileOpen ? "is-open" : ""}`} role="dialog" aria-label="Mobile menu">
        {NAV_ITEMS.map((item) => (
          <a key={item.id} href={item.href} onClick={() => setMobileOpen(false)}>
            {item.label}
          </a>
        ))}
        <div style={{ height: 1, background: "rgba(255,255,255,0.08)", margin: "8px 0" }} />
        {isAuthenticated ? (
          <Link to="/dashboard" className="pp-btn pp-btn-primary" onClick={() => setMobileOpen(false)}>
            <span>Go to Dashboard</span>
            <ArrowRight size={15} />
          </Link>
        ) : (
          <>
            <Link to="/login" className="pp-btn pp-btn-secondary" onClick={() => setMobileOpen(false)}>
              Sign In
            </Link>
            <Link to="/register" className="pp-btn pp-btn-primary" onClick={() => setMobileOpen(false)}>
              <span>Get Started</span>
              <ArrowRight size={15} />
            </Link>
          </>
        )}
      </div>
    </>
  );
}
