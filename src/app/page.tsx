import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ResearchLabSection } from "@/components/ResearchLabSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ExpertiseAndEducationSection } from "@/components/ExpertiseAndEducationSection";
import { ContactFooterSection } from "@/components/ContactFooterSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ResearchLabSection />
      <ProjectsSection />
      <ExperienceSection />
      <ExpertiseAndEducationSection />
      <ContactFooterSection />
    </>
  );
}
