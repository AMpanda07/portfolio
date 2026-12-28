"use client";

import { Link000, Link001 } from "@/components/ui/skiper-ui/skiper40";
import { PROFILE } from "@/data/portfolio";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-zinc-900 bg-[#f6f3eb]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <a
          href="#top"
          className="inline-flex items-center gap-2 font-mono text-sm font-bold tracking-tight text-zinc-900"
        >
          <span>{PROFILE.handle}</span>
          <span className="border border-zinc-900 bg-amber-200 px-1.5 py-0.5 text-[10px] font-medium uppercase">
            raw.v2
          </span>
        </a>

        <nav className="hidden items-center gap-7 font-mono text-xs uppercase tracking-wider text-zinc-800 md:flex">
          <Link000 href="#projects">01.work</Link000>
          <Link000 href="#skills">02.stack</Link000>
          <Link000 href="#about">03.notes</Link000>
          <Link000 href="#contact">04.ping</Link000>
        </nav>

        <div className="font-mono text-xs font-semibold text-zinc-900">
          <Link001 href={PROFILE.github}>github</Link001>
        </div>
      </div>
    </header>
  );
}
