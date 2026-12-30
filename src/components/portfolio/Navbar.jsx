"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Moon, Sun, Volume2, VolumeX, X } from "lucide-react";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Link000 } from "@/components/ui/skiper-ui/skiper40";
import { useSoundEffects } from "@/components/portfolio/SoundEffectsProvider";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "#top", label: "Home", active: true },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#activity", label: "Activity" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { soundEnabled, toggleSound } = useSoundEffects();

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-800/20 bg-[#f4efe6]/80 backdrop-blur-md transition-colors duration-300 dark:border-stone-700/50 dark:bg-[#141311]/80">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center text-xl font-bold italic tracking-tight text-stone-900 transition-colors hover:text-[#8c2d2d] dark:text-stone-100 dark:hover:text-rose-400"
        >
          {PROFILE.monogram}
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm italic text-stone-800 dark:text-stone-200 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link000
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-[#8c2d2d] dark:hover:text-rose-400"
            >
              {item.active ? (
                <AnnotatedText variant="underline" color="text-[#9f2d2d]" delay={0.1}>
                  {item.label}
                </AnnotatedText>
              ) : (
                item.label
              )}
            </Link000>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            data-sound-toggle="true"
            onClick={toggleSound}
            aria-label={soundEnabled ? "Mute click sounds" : "Enable click sounds"}
            title={soundEnabled ? "Sound on" : "Sound off"}
            className="smooth-btn inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-800/35 bg-[#f8f4ec]/90 text-stone-800 hover:border-[#9f2d2d]/50 hover:text-[#8c2d2d] dark:border-stone-600/70 dark:bg-stone-900/80 dark:text-stone-200 dark:hover:border-rose-400/50 dark:hover:text-rose-300"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-60" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light paper theme" : "Switch to dark ink theme"}
            className="smooth-btn inline-flex h-10 w-14 items-center justify-start rounded-full border border-stone-800/35 bg-[#f8f4ec]/90 px-2 text-stone-900 hover:border-[#9f2d2d]/50 dark:justify-end dark:border-stone-600/70 dark:bg-stone-900/80 dark:text-stone-100 dark:hover:border-rose-400/50"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="smooth-btn inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-800/35 bg-[#f8f4ec]/90 text-stone-900 md:hidden dark:border-stone-600/70 dark:bg-stone-900/80 dark:text-stone-100"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, height: "auto", filter: "blur(0px)" }}
            exit={{ opacity: 0, height: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-stone-800/15 bg-[#f4efe6]/95 backdrop-blur-md md:hidden dark:border-stone-700/50 dark:bg-[#141311]/95"
          >
            <ul className="grid grid-cols-2 gap-1.5 px-4 py-3">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="smooth-btn flex min-h-[44px] items-center rounded-xl border border-transparent px-3 py-2 text-sm italic text-stone-800 hover:border-stone-800/20 hover:bg-[#f8f4ec] dark:text-stone-200 dark:hover:border-stone-600/60 dark:hover:bg-stone-900"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
