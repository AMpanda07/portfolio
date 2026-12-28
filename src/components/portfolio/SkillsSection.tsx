"use client";

import { AnnotatedText } from "@/components/ui/annotated-text";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-dashed border-zinc-300 px-6 py-16 md:py-20"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 space-y-1.5">
          <p className="font-mono text-xs text-zinc-500">02 / stack</p>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
            Working with{" "}
            <AnnotatedText variant="circle" color="text-blue-600" delay={0.2}>
              raw
            </AnnotatedText>{" "}
            building blocks.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="flex flex-col justify-between border border-zinc-900/80 bg-[#fcfbf7] p-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-dashed border-zinc-300 pb-2.5">
                  <h3 className="text-base font-semibold text-zinc-900">
                    {group.title}
                  </h3>
                  <span className="font-mono text-xs text-zinc-700">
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

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-dashed border-zinc-300 pt-4">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="border border-zinc-300 px-2 py-0.5 font-mono text-[11px] text-zinc-800"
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
