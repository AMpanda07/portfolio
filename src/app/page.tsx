import { Navbar } from "@/components/portfolio/Navbar";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { AboutContactSection } from "@/components/portfolio/AboutContactSection";

export default function Home() {
  return (
    <div className="relative min-h-screen text-stone-900 dark:text-stone-100">
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <AboutContactSection />
      </main>
    </div>
  );
}
