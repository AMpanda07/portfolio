"use client";

import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Link000 } from "@/components/ui/skiper-ui/skiper40";
import { PROFILE } from "@/data/portfolio";

export function Navbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-800/35 bg-[#f4efe6]/90 backdrop-blur-sm dark:border-stone-700/60 dark:bg-[#141311]/90">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a
          href="#top"
          className="text-xl font-bold italic tracking-tight text-stone-900 dark:text-stone-100"
        >
          {PROFILE.monogram}
        </a>

        <nav className="hidden items-center gap-8 text-sm italic text-stone-800 dark:text-stone-200 md:flex">
          <Link000 href="#top">
            <AnnotatedText variant="underline" color="text-[#9f2d2d]" delay={0.1}>
              Home
            </AnnotatedText>
          </Link000>
          <Link000 href="#projects">Projects</Link000>
          <Link000 href="#about">About</Link000>
          <Link000 href="#contact">Contact</Link000>
        </nav>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className="inline-flex h-8 w-14 items-center justify-start rounded-full border border-stone-800 bg-[#f8f4ec] px-1.5 text-stone-900 transition-colors hover:bg-stone-200/70 dark:justify-end dark:border-stone-500 dark:bg-stone-800 dark:text-stone-100"
        >
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
