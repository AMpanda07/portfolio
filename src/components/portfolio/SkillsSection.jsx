"use client";

import { AnnotatedText } from "@/components/ui/annotated-text";
import { SKILL_CATEGORIES } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-stone-800/25 px-4 py-14 dark:border-stone-700/60 sm:px-6 md:py-20"
    >
      <div className="mx-auto max-w-5xl space-y-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-stone-800/20 pb-3 dark:border-stone-700/60">
          <h2 className="text-3xl font-semibold italic tracking-tight text-stone-900 dark:text-stone-100">
            <AnnotatedText variant="underline" color="text-[#9f2d2d]" delay={0.2}>
              Technical Skills
            </AnnotatedText>
          </h2>
          <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
            tools &amp; stack in active use
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="border border-stone-800/75 bg-[#f8f4ec]/70 p-5 dark:border-stone-600 dark:bg-stone-900/50"
            >
              <h3 className="border-b border-dashed border-stone-300 pb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#8c2d2d] dark:border-stone-700 dark:text-rose-400">
                {category.title}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-stone-700/70 bg-[#f4efe6] px-3 py-1 text-xs text-stone-800 dark:border-stone-600 dark:bg-stone-950/60 dark:text-stone-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
