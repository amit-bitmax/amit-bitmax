import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { StrengthsSection } from "@/components/sections/StrengthsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { GitHubAnalyticsSection } from "@/components/sections/GitHubAnalyticsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <TechStackSection />
        <StrengthsSection />
        <ProjectsSection />
        <ExperienceSection />
        <GitHubAnalyticsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
