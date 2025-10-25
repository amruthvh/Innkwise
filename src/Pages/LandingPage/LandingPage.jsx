import { useLocation, useNavigate } from "react-router-dom";
import { useCallback, useEffect, useRef } from "react";

import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import HowItWorks from "../../components/HowItWorks";
import { Features } from "../../components/Features";
import { FounderNote } from "../../components/FounderNote";
import { Footer } from "../../components/Footer";
import { WaitlistForm } from "../../components/WaitlistForm";

export default function LandingPage() {
  const location = useLocation();
  const navigate = useNavigate();
  // Refs
  const sectionRefs = {
    waitlist: useRef(null),
    howItWorks: useRef(null),
    features: useRef(null),
    founderNote: useRef(null),
    contact: useRef(null),
  };

  // Scroll handler
  const scrollToSection = useCallback(
    (section) => {
      sectionRefs[section]?.current?.scrollIntoView({ behavior: "smooth" });
    },
    [sectionRefs]
  );

  useEffect(() => {
    const navEntry = performance.getEntriesByType("navigation")[0];
    const isRefresh = navEntry?.type === "reload";

    if (isRefresh && location.state?.scrollTo !== "howItWorks") {
      // On page reload, scroll to top
      window.scrollTo({ top: 0, behavior: "instant" });
    } else if (location.state?.scrollTo) {
      // On navigation from /success (or any route)
      const section = location.state.scrollTo;

      setTimeout(() => {
        scrollToSection(section);
      }, 100);
    }
  }, [location, scrollToSection]);
  // useEffect(() => {
  //   window.scrollTo({ top: 0, behavior: "instant" });
  // }, []);

  // Scroll to section if navigation state exists
  // useEffect(() => {
  //   if (location.state?.scrollTo == "howItWorks") {
  //     const section = location.state.scrollTo;
  //     // Slight delay ensures ref is available
  //     setTimeout(() => {
  //       scrollToSection(section);
  //     }, 100);
  //   }
  // }, [location.state, scrollToSection]);
  return (
    <div className="min-h-screen">
      <Navbar
        onJoinClick={() => scrollToSection("waitlist")}
        scrollToHowItWorks={() => scrollToSection("howItWorks")}
        scrollToFeatures={() => scrollToSection("features")}
        scrollToFounderNotes={() => scrollToSection("founderNote")}
        scrollToContact={() => scrollToSection("contact")}
      />

      <Hero scrollToWaitlist={() => scrollToSection("waitlist")} />

      <div ref={sectionRefs.howItWorks}>
        <HowItWorks />
      </div>

      <div ref={sectionRefs.features}>
        <Features />
      </div>

      <div ref={sectionRefs.waitlist}>
        <WaitlistForm />
      </div>

      <div ref={sectionRefs.founderNote}>
        <FounderNote />
      </div>

      <div ref={sectionRefs.contact}>
        <Footer />
      </div>
    </div>
  );
}
