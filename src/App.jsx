import "./App.css";

import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { WorkSection } from "./components/WorkSection";
import { TimelineSection } from "./components/TimelineSection";
import { PublicationSection } from "./components/PublicationSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { BeyondSection } from "./components/BeyondSection";
import { LensSection } from "./components/LensSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <Navigation />

      <main>
        <Hero />
        <WorkSection />
        <TimelineSection />
        <PublicationSection />
        <ExperienceSection />
        <BeyondSection />
        <LensSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
