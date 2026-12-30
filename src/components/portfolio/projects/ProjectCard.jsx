"use client";

import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { ProjectMeta, TechTags } from "@/components/portfolio/projects/ProjectMeta";
import { ProjectPreview } from "@/components/portfolio/projects/ProjectPreview";
import { ProjectCaseStudy } from "@/components/portfolio/projects/ProjectCaseStudy";

export function ProjectCard({
  project,
  index,
  total,
  featured = false,
  isExpanded,
  onToggle,
}) {
  const panelId = `case-study-${project.id}`;

  return (
    <article className="sketch-card group/card flex h-full flex-col justify-between p-5 sm:p-7">
      <div>
        {/* Featured Asymmetric Spread */}
        {featured ? (
          <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <ProjectPreview projectId={project.id} />
            </div>

            <div className="flex flex-col justify-between space-y-5 lg:col-span-5">
              <div className="space-y-4">
                <ProjectMeta
                  index={index}
                  total={total}
                  category={project.category}
                  status={project.status}
                />

                <div>
                  <h3 className="text-2xl font-bold italic tracking-tight text-stone-900 dark:text-stone-100 sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-stone-800 dark:text-stone-200 sm:text-[15px]">
                    {project.oneLiner}
                  </p>
                </div>

                <ul className="space-y-1.5 border-l-2 border-[#8c2d2d]/60 pl-3.5 text-xs leading-relaxed text-stone-700 dark:border-rose-400/60 dark:text-stone-300">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <TechTags stack={project.stack} />
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-dashed border-stone-300/90 pt-4 dark:border-stone-700/80">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="smooth-btn inline-flex min-h-[40px] items-center gap-1.5 border border-stone-900 bg-stone-900 px-3.5 py-1.5 font-mono text-xs text-[#f4efe6] hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9f2d2d]/60 dark:border-stone-200 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="smooth-btn inline-flex min-h-[40px] items-center gap-1.5 border border-[#8c2d2d]/50 bg-[#f4efe6]/90 px-3.5 py-1.5 font-mono text-xs text-[#8c2d2d] hover:border-[#8c2d2d] hover:bg-[#fcfaf5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9f2d2d]/60 dark:border-rose-400/50 dark:bg-stone-900 dark:text-rose-300 dark:hover:border-rose-300"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => onToggle(project.id)}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  className="smooth-btn inline-flex min-h-[40px] items-center gap-1.5 border border-stone-800/30 bg-[#f4efe6]/80 px-3 py-1.5 font-mono text-xs text-stone-800 hover:border-stone-900/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9f2d2d]/60 dark:border-stone-600/70 dark:bg-stone-900/70 dark:text-stone-200 dark:hover:border-stone-400"
                >
                  <span>{isExpanded ? "Hide Notes" : "Read Case Study"}</span>
                  {isExpanded ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Secondary Editorial Card */
          <div className="flex flex-col space-y-5">
            <ProjectPreview projectId={project.id} />

            <div className="space-y-3.5">
              <ProjectMeta
                index={index}
                total={total}
                category={project.category}
                status={project.status}
              />

              <div>
                <h3 className="text-xl font-bold italic tracking-tight text-stone-900 dark:text-stone-100 sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  {project.oneLiner}
                </p>
              </div>

              <ul className="space-y-1 border-l-2 border-stone-800/35 pl-3 text-xs leading-relaxed text-stone-700 dark:border-stone-500/60 dark:text-stone-300">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <TechTags stack={project.stack} />
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions for Secondary Cards */}
      {!featured && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-stone-300/90 pt-4 dark:border-stone-700/80">
          <div className="flex items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="smooth-btn inline-flex min-h-[38px] items-center gap-1.5 border border-stone-900 bg-stone-900 px-3 py-1 font-mono text-xs text-[#f4efe6] hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9f2d2d]/60 dark:border-stone-200 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1 font-mono text-xs text-[#8c2d2d] underline decoration-[#8c2d2d]/45 underline-offset-4 hover:text-[#6e1f1f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9f2d2d]/60 dark:text-rose-400"
              >
                <span>Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggle(project.id)}
            aria-expanded={isExpanded}
            aria-controls={panelId}
            className="smooth-btn inline-flex min-h-[38px] items-center gap-1.5 border border-stone-800/30 bg-[#f4efe6]/80 px-3 py-1 font-mono text-xs text-stone-800 hover:border-stone-900/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9f2d2d]/60 dark:border-stone-600/70 dark:bg-stone-900/70 dark:text-stone-200 dark:hover:border-stone-400"
          >
            <span>{isExpanded ? "Hide Notes" : "Case Study"}</span>
            {isExpanded ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      )}

      <ProjectCaseStudy
        project={project}
        isExpanded={isExpanded}
        panelId={panelId}
      />
    </article>
  );
}
