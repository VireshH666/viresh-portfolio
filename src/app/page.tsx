import {
  HeroSection,
  AboutSection,
  ProjectsSection,
  SkillsSection,
  EducationSection,
  ContactSection,
} from "@/components/sections";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
    </main>
  );
}