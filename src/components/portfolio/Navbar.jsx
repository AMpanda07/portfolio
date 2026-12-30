"use client";

import { useState, useEffect } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Link000 } from "@/components/ui/skiper-ui/skiper40";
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

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-800/35 bg-[#f4efe6]/95 backdrop-blur-sm dark:border-stone-700/60 dark:bg-[#141311]/95">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center text-xl font-bold italic tracking-tight text-stone-900 dark:text-stone-100"
        >
          {PROFILE.monogram}
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm italic text-stone-800 dark:text-stone-200 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link000 key={item.href} href={item.href}>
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
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light paper theme" : "Switch to dark ink theme"}
            className="inline-flex h-10 w-14 items-center justify-start rounded-full border border-stone-800 bg-[#f8f4ec] px-2 text-stone-900 transition-colors hover:bg-stone-200/70 dark:justify-end dark:border-stone-500 dark:bg-stone-800 dark:text-stone-100"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-stone-800 bg-[#f8f4ec] text-stone-900 md:hidden dark:border-stone-500 dark:bg-stone-800 dark:text-stone-100"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-stone-800/20 bg-[#f4efe6] px-4 py-3 md:hidden dark:border-stone-700/60 dark:bg-[#141311]"
        >
          <ul className="grid grid-cols-2 gap-1.5">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center border border-transparent px-3 py-2 text-sm italic text-stone-800 hover:border-stone-800/30 hover:bg-[#f8f4ec] dark:text-stone-200 dark:hover:border-stone-600 dark:hover:bg-stone-900"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
