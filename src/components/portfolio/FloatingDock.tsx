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
      icon: <Home className="h-5 w-5 text-zinc-900" />,
      onClick: () => scrollTo("top"),
    },
    {
      id: "projects",
      label: "Work",
      icon: <FolderKanban className="h-5 w-5 text-zinc-900" />,
      onClick: () => scrollTo("projects"),
    },
    {
      id: "skills",
      label: "Stack",
      icon: <Layers className="h-5 w-5 text-zinc-900" />,
      onClick: () => scrollTo("skills"),
    },
    {
      id: "about",
      label: "Notes",
      icon: <User className="h-5 w-5 text-zinc-900" />,
      onClick: () => scrollTo("about"),
    },
    {
      id: "contact",
      label: "Ping",
      icon: <Mail className="h-5 w-5 text-zinc-900" />,
      onClick: () => scrollTo("contact"),
    },
    {
      id: "github",
      label: "GitHub",
      icon: <Github className="h-5 w-5 text-rose-600" />,
      onClick: () => window.open(PROFILE.github, "_blank", "noopener,noreferrer"),
    },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
      <div className="pointer-events-auto">
        <MagneticDock
          items={items}
          iconSize={40}
          maxScale={1.3}
          magneticDistance={100}
          variant="solid"
          position="bottom"
          className="rounded-none border border-zinc-900/80 bg-[#fcfbf7]"
        />
      </div>
    </div>
  );
}
