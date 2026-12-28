"use client";

import { Home, FolderKanban, Layers, User, Mail, Github } from "lucide-react";
import { MagneticDock, type DockItemData } from "@/components/ui/magnetic-dock";
import { PROFILE } from "@/data/portfolio";

export function FloatingDock() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const items: DockItemData[] = [
    {
      id: "home",
      label: "Home",
      icon: <Home className="h-5 w-5 text-zinc-200" />,
      onClick: () => scrollTo("top"),
    },
    {
      id: "projects",
      label: "Projects",
      icon: <FolderKanban className="h-5 w-5 text-zinc-200" />,
      onClick: () => scrollTo("projects"),
    },
    {
      id: "skills",
      label: "Capabilities",
      icon: <Layers className="h-5 w-5 text-zinc-200" />,
      onClick: () => scrollTo("skills"),
    },
    {
      id: "about",
      label: "About",
      icon: <User className="h-5 w-5 text-zinc-200" />,
      onClick: () => scrollTo("about"),
    },
    {
      id: "contact",
      label: "Contact",
      icon: <Mail className="h-5 w-5 text-zinc-200" />,
      onClick: () => scrollTo("contact"),
    },
    {
      id: "github",
      label: "GitHub",
      icon: <Github className="h-5 w-5 text-amber-300" />,
      onClick: () => window.open(PROFILE.github, "_blank", "noopener,noreferrer"),
    },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
      <div className="pointer-events-auto">
        <MagneticDock
          items={items}
          iconSize={42}
          maxScale={1.35}
          magneticDistance={110}
          variant="glass"
          position="bottom"
          className="border-zinc-800/80 bg-zinc-900/75"
        />
      </div>
    </div>
  );
}
