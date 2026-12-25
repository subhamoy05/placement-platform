import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/landing/Navbar";
import HeroSection from "../components/landing/HeroSection";
import FeaturesSection from "../components/landing/FeaturesSection";
import HowItWorksSection from "../components/landing/HowItWorksSection";
import DashboardPreviewSection from "../components/landing/DashboardPreviewSection";
import StudentSuccessSection from "../components/landing/StudentSuccessSection";
import CompaniesSection from "../components/landing/CompaniesSection";
import CTASection from "../components/landing/CTASection";
import Footer from "../components/landing/Footer";
import "./Home.css";

function Home() {
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const targets = document.querySelectorAll(".pp-reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pp-landing">
      <Navbar isAuthenticated={isAuthenticated} />
      <main>
        <HeroSection isAuthenticated={isAuthenticated} />
        <FeaturesSection />
        <HowItWorksSection />
        <DashboardPreviewSection />
        <StudentSuccessSection />
        <CompaniesSection />
        <CTASection isAuthenticated={isAuthenticated} />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
