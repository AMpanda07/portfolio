"use client";

import { Link000, Link001 } from "@/components/ui/skiper-ui/skiper40";
import { PROFILE } from "@/data/portfolio";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/60 bg-zinc-950/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#top"
          className="font-mono text-sm font-semibold tracking-tight text-zinc-100 transition-colors hover:text-amber-300"
        >
          {PROFILE.handle}
          <span className="text-amber-400">.</span>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-zinc-300 md:flex">
          <Link000 href="#projects" className="hover:text-zinc-50">
            Projects
          </Link000>
          <Link000 href="#skills" className="hover:text-zinc-50">
            Capabilities
          </Link000>
          <Link000 href="#about" className="hover:text-zinc-50">
            About
          </Link000>
          <Link000 href="#contact" className="hover:text-zinc-50">
            Contact
          </Link000>
        </nav>

        <div className="flex items-center gap-4 text-sm text-zinc-200">
          <Link001 href={PROFILE.github} className="hover:text-amber-300">
            GitHub
          </Link001>
        </div>
      </div>
    </header>
  );
}
