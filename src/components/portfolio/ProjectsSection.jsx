"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, ChevronUp, Layers } from "lucide-react";
import { Magnetic } from "@/components/ui/magnetic";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Link001 } from "@/components/ui/skiper-ui/skiper40";
import { BlurReveal } from "@/components/portfolio/MotionPrimitives";
import { PROJECTS, PROFILE } from "@/data/portfolio";

export function ProjectsSection() {
  const [expandedId, setExpandedId] = useState("kizora");

  const toggleProject = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      className="border-b border-stone-800/20 px-4 py-16 dark:border-stone-700/50 sm:px-6 md:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <BlurReveal className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-stone-800/15 pb-3 dark:border-stone-700/50">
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
            className="min-h-[44px] text-sm italic text-stone-700 transition-colors hover:text-[#8c2d2d] dark:text-stone-300 dark:hover:text-rose-400"
          >
            View All on GitHub
          </Link001>
        </BlurReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {PROJECTS.map((project, index) => {
            const isExpanded = expandedId === project.id;
            return (
              <BlurReveal
                key={project.id}
                delay={index * 0.08}
                className={isExpanded ? "md:col-span-3" : ""}
              >
                <article className="sketch-card flex h-full flex-col justify-between p-5 sm:p-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-stone-300/90 pb-2.5 dark:border-stone-700/80">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#8c2d2d] dark:text-rose-400">
                        0{index + 1} · {project.category}
                      </span>

                      <div className="flex items-center gap-4">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-xs text-[#8c2d2d] underline decoration-[#8c2d2d]/40 underline-offset-4 transition-colors hover:text-[#6e1f1f] hover:decoration-[#8c2d2d] dark:text-rose-400 dark:hover:text-rose-300"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-stone-700 underline decoration-stone-400/70 underline-offset-4 transition-colors hover:text-stone-950 hover:decoration-stone-900 dark:text-stone-300 dark:hover:text-stone-100"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>

                    <div className="border-l-2 border-stone-800/50 pl-3.5 dark:border-stone-400/70">
                      <h3 className="text-xl font-semibold italic tracking-tight text-stone-900 dark:text-stone-100">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex items-start gap-2 rounded-lg border border-dashed border-stone-400/60 bg-[#f4efe6]/75 px-3 py-2 font-mono text-[11px] text-stone-700 backdrop-blur-[2px] dark:border-teal-400/30 dark:bg-[#192124]/65 dark:text-teal-200">
                      <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8c2d2d] dark:text-teal-300" />
                      <span>{project.architecture}</span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key={`${project.id}-details`}
                          initial={{ opacity: 0, height: 0, filter: "blur(6px)" }}
                          animate={{ opacity: 1, height: "auto", filter: "blur(0px)" }}
                          exit={{ opacity: 0, height: 0, filter: "blur(6px)" }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="grid gap-6 border-t border-dashed border-stone-300/90 pt-4 dark:border-stone-700/80 md:grid-cols-12">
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
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-800/12 pt-4 dark:border-stone-700/50">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="smooth-pill bg-[#f4efe6]/70 px-2.5 py-0.5 text-[11px] italic text-stone-800 dark:bg-stone-950/50 dark:text-stone-200"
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
                        className="smooth-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-stone-800/35 bg-[#f4efe6]/90 px-3.5 py-1 font-mono text-xs text-stone-900 hover:border-[#9f2d2d]/50 hover:bg-[#fcfaf5] dark:border-stone-600/70 dark:bg-stone-900 dark:text-stone-100 dark:hover:border-rose-400/50 dark:hover:bg-stone-800"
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
              </BlurReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
