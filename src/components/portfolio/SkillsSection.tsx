"use client";

import { AnnotatedText } from "@/components/ui/annotated-text";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-zinc-800/70 bg-zinc-950 py-24 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
            02 / Capabilities
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            Engineering with{" "}
            <AnnotatedText
              variant="circle"
              color="text-amber-400/80"
              delay={0.2}
            >
              precision
            </AnnotatedText>{" "}
            &amp; intent.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-7 transition-colors hover:border-zinc-700"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-zinc-50">
                    {group.title}
                  </h3>
                  <span className="font-mono text-xs text-zinc-400">
                    <AnnotatedText
                      variant={group.variant}
                      color="text-amber-400"
                      delay={0.25}
                    >
                      {group.annotation}
                    </AnnotatedText>
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-zinc-400">
                  {group.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-800/80 pt-5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-zinc-800 bg-zinc-950/70 px-3 py-1 font-mono text-xs text-zinc-300"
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
