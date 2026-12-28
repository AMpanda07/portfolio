"use client";

import { Link000, Link001 } from "@/components/ui/skiper-ui/skiper40";
import { PROFILE } from "@/data/portfolio";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-300 bg-[#faf8f2]/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-6">
        <a
          href="#top"
          className="font-mono text-sm font-semibold tracking-tight text-zinc-900"
        >
          {PROFILE.handle}
        </a>

        <nav className="hidden items-center gap-7 font-mono text-xs text-zinc-600 md:flex">
          <Link000 href="#projects" className="hover:text-zinc-950">
            work
          </Link000>
          <Link000 href="#skills" className="hover:text-zinc-950">
            stack
          </Link000>
          <Link000 href="#about" className="hover:text-zinc-950">
            notes
          </Link000>
          <Link000 href="#contact" className="hover:text-zinc-950">
            ping
          </Link000>
        </nav>

        <div className="font-mono text-xs text-zinc-800">
          <Link001 href={PROFILE.github}>github</Link001>
        </div>
      </div>
    </header>
  );
}
