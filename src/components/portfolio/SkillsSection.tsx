"use client";

import { AnnotatedText } from "@/components/ui/annotated-text";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b-2 border-zinc-900 px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-600">
            fig. 02 — tools &amp; craft
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Working with{" "}
            <AnnotatedText
              variant="circle"
              color="text-blue-600"
              delay={0.2}
            >
              raw
            </AnnotatedText>{" "}
            building blocks.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="flex flex-col justify-between border-2 border-zinc-900 bg-[#fbf9f4] p-6 shadow-[4px_4px_0px_#18181b]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-dashed border-zinc-400 pb-3">
                  <h3 className="text-lg font-bold text-zinc-900">
                    {group.title}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-zinc-800">
                    <AnnotatedText
                      variant={group.variant}
                      color="text-amber-500"
                      delay={0.25}
                    >
                      {group.annotation}
                    </AnnotatedText>
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-zinc-700">
                  {group.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-dashed border-zinc-300 pt-4">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="border border-zinc-900 bg-[#f6f3eb] px-2.5 py-0.5 font-mono text-[11px] text-zinc-900"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
