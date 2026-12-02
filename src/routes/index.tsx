import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "../components/UI/HeroSection";
import { ManifestoSection } from "../components/UI/ManifestoSection";
import { ProjectsSection } from "../components/UI/ProjectsSection";
import { ServicesSection } from "../components/UI/ServicesSection";
import { TechStackSection } from "../components/UI/MetricsSection";
import { ContactSection } from "../components/UI/ContactSection";

export const Route = createFileRoute("/")({
  component: function IndexPage() {
    return (
      <div className="flex flex-col w-full">
        {/* Act 2: The Hook & Interactive Physics */}
        <HeroSection />

        {/* Act 3: The Manifesto / Core Stance */}
        <ManifestoSection />

        {/* Act 4: Curated Artifacts & Case Studies */}
        <ProjectsSection />

        {/* Act 5: Capabilities & Services Interactive Matrix */}
        <ServicesSection />

        {/* Act 6: Proven Impact & Quantifiable Metrics */}
        <TechStackSection />

        {/* Act 7: The Conversion Terminal & Expansive Footer */}
        <ContactSection />
      </div>
    );
  },
});
