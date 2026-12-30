"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Layers } from "lucide-react";

export function ProjectCaseStudy({ project, isExpanded, panelId }) {
  const prefersReduced = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {isExpanded && (
        <motion.div
          id={panelId}
          initial={
            prefersReduced
              ? { opacity: 1, height: "auto" }
              : { opacity: 0, height: 0, filter: "blur(5px)" }
          }
          animate={
            prefersReduced
              ? { opacity: 1, height: "auto" }
              : { opacity: 1, height: "auto", filter: "blur(0px)" }
          }
          exit={
            prefersReduced
              ? { opacity: 0, height: 0 }
              : { opacity: 0, height: 0, filter: "blur(5px)" }
          }
          transition={{ duration: prefersReduced ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="mt-5 space-y-5 border-t border-dashed border-stone-400/60 pt-5 dark:border-stone-700/80">
            {/* Architecture Flow */}
            <div className="flex items-start gap-2 rounded-sm border border-dashed border-stone-400/70 bg-[#f4efe6]/85 px-3 py-2 font-mono text-[11px] text-stone-700 dark:border-stone-700 dark:bg-stone-950/60 dark:text-stone-300">
              <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8c2d2d] dark:text-rose-400" />
              <span>{project.architecture}</span>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-100">
                    Motivation &amp; Problem
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    {project.motivation}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-100">
                    Technical Implementation
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    {project.technicalImplementation}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-100">
                    My Contribution
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    {project.contribution}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-100">
                    Main Features
                  </h4>
                  <ul className="mt-1.5 space-y-1.5 text-sm text-stone-700 dark:text-stone-300">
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

                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-100">
                    Engineering Challenges
                  </h4>
                  <ul className="mt-1.5 space-y-1.5 text-sm text-stone-700 dark:text-stone-300">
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
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-stone-800/12 pt-3 font-mono text-xs dark:border-stone-700/60">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1 text-stone-900 underline decoration-stone-400 underline-offset-4 hover:text-[#8c2d2d] hover:decoration-[#8c2d2d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9f2d2d]/60 dark:text-stone-100 dark:hover:text-rose-400"
              >
                <span>Inspect Repository</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1 text-[#8c2d2d] underline decoration-[#8c2d2d]/45 underline-offset-4 hover:text-[#6e1f1f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9f2d2d]/60 dark:text-rose-400 dark:hover:text-rose-300"
                >
                  <span>Open Live Application</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
