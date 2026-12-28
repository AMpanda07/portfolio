import { Navbar } from "@/components/portfolio/Navbar";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { SkillsSection } from "@/components/portfolio/SkillsSection";
import { AboutContactSection } from "@/components/portfolio/AboutContactSection";
import { FloatingDock } from "@/components/portfolio/FloatingDock";

export default function Home() {
  return (
    <div className="relative min-h-screen text-zinc-900">
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <AboutContactSection />
      </main>
      <FloatingDock />
    </div>
  );
}
