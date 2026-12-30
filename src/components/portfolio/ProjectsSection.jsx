"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Layers } from "lucide-react";
import { Magnetic } from "@/components/ui/magnetic";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Link001 } from "@/components/ui/skiper-ui/skiper40";
import { PROJECTS, PROFILE } from "@/data/portfolio";

export function ProjectsSection() {
  const [expandedId, setExpandedId] = useState("kizora");

  const toggleProject = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      className="border-b border-stone-800/25 px-4 py-14 dark:border-stone-700/60 sm:px-6 md:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-stone-800/20 pb-3 dark:border-stone-700/60">
          <div>
            <h2 className="text-3xl font-semibold italic tracking-tight text-stone-900 dark:text-stone-100">
              <AnnotatedText
                variant="underline"
                color="text-[#9f2d2d]"
                delay={0.2}
              >
                My Projects
              </AnnotatedText>
            </h2>
            <p className="mt-1.5 font-mono text-xs text-stone-600 dark:text-stone-400">
              Expand any project for architecture notes, implemented features,
              and engineering challenges.
            </p>
          </div>

          <Link001
            href={PROFILE.github}
            className="min-h-[44px] text-sm italic text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-stone-100"
          >
            View All on GitHub
          </Link001>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {PROJECTS.map((project, index) => {
            const isExpanded = expandedId === project.id;
            return (
              <article
                key={project.id}
                className={`flex flex-col justify-between border border-stone-800/80 bg-[#f8f4ec]/80 p-5 transition-colors dark:border-stone-600 dark:bg-stone-900/50 ${
                  isExpanded ? "md:col-span-3" : ""
                }`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-stone-300 pb-2.5 dark:border-stone-700">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#8c2d2d] dark:text-rose-400">
                      0{index + 1} · {project.category}
                    </span>

                    <div className="flex items-center gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-[#8c2d2d] underline decoration-[#8c2d2d]/50 underline-offset-4 hover:text-[#6e1f1f] dark:text-rose-400 dark:hover:text-rose-300"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-stone-700 underline decoration-stone-400 underline-offset-4 hover:text-stone-950 dark:text-stone-300 dark:hover:text-stone-100"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="border-l-2 border-stone-800/70 pl-3.5 dark:border-stone-400">
                    <h3 className="text-xl font-semibold italic tracking-tight text-stone-900 dark:text-stone-100">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex items-start gap-2 border border-dashed border-stone-400/80 bg-[#f4efe6]/80 px-3 py-2 font-mono text-[11px] text-stone-700 dark:border-stone-700 dark:bg-stone-950/60 dark:text-stone-300">
                    <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8c2d2d] dark:text-rose-400" />
                    <span>{project.architecture}</span>
                  </div>

                  {isExpanded && (
                    <div className="grid gap-6 border-t border-dashed border-stone-300 pt-4 dark:border-stone-700 md:grid-cols-12">
                      <div className="space-y-2 md:col-span-4">
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-100">
                          Problem &amp; Approach
                        </h4>
                        <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                          {project.problemSolution}
                        </p>
                      </div>

                      <div className="space-y-2 md:col-span-4">
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-100">
                          Key Features
                        </h4>
                        <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300">
                          {project.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2">
                              <span className="font-mono text-[#8c2d2d] dark:text-rose-400">
                                -
                              </span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2 md:col-span-4">
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-100">
                          Engineering Challenges
                        </h4>
                        <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300">
                          {project.challenges.map((ch) => (
                            <li key={ch} className="flex items-start gap-2">
                              <span className="font-mono text-[#8c2d2d] dark:text-rose-400">
                                *
                              </span>
                              <span>{ch}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-800/15 pt-4 dark:border-stone-700/60">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-stone-700/80 px-2.5 py-0.5 text-[11px] italic text-stone-800 dark:border-stone-500 dark:text-stone-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Magnetic intensity={0.2} range={70}>
                    <button
                      type="button"
                      onClick={() => toggleProject(project.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex min-h-[38px] items-center gap-1.5 border border-stone-800 bg-[#f4efe6] px-3 py-1 font-mono text-xs text-stone-900 transition-colors hover:bg-stone-200/70 dark:border-stone-500 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800"
                    >
                      <span>{isExpanded ? "Hide Details" : "Case Study"}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </Magnetic>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
