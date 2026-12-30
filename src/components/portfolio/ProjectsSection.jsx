"use client";

import { useState } from "react";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Link001 } from "@/components/ui/skiper-ui/skiper40";
import { BlurReveal } from "@/components/portfolio/MotionPrimitives";
import { ProjectCard } from "@/components/portfolio/projects/ProjectCard";
import { PROJECTS, PROFILE } from "@/data/portfolio";

export function ProjectsSection() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleProject = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const [featured, ...secondary] = PROJECTS;
  const total = PROJECTS.length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-stone-800/20 px-4 py-16 dark:border-stone-700/50 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Editorial Section Header */}
        <BlurReveal className="mb-12 flex flex-col justify-between gap-5 border-b border-stone-800/20 pb-5 dark:border-stone-700/60 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">
              selected work · 0{total} projects
            </p>
            <h2
              id="projects-heading"
              className="text-3xl font-bold italic tracking-tight text-stone-900 dark:text-stone-100 sm:text-4xl"
            >
              <AnnotatedText
                variant="underline"
                color="text-[#9f2d2d]"
                delay={0.2}
              >
                Things I&apos;ve Built
              </AnnotatedText>
            </h2>
            <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
              Real full-stack applications and interactive frontend builds—each
              documented with architecture notes, trade-offs, and source code.
            </p>
          </div>

          <Link001
            href={PROFILE.github}
            className="min-h-[44px] shrink-0 font-mono text-xs text-stone-700 transition-colors hover:text-[#8c2d2d] dark:text-stone-300 dark:hover:text-rose-400"
          >
            All Repositories
          </Link001>
        </BlurReveal>

        {/* Asymmetric Editorial Grid */}
        <div className="space-y-8">
          {/* Row 1: Full-width Featured Project (KIZORA) */}
          {featured && (
            <BlurReveal delay={0.05}>
              <ProjectCard
                project={featured}
                index={0}
                total={total}
                featured
                isExpanded={expandedId === featured.id}
                onToggle={toggleProject}
              />
            </BlurReveal>
          )}

          {/* Row 2: Asymmetric Pair (ForesType 7 cols + MethylMolecules 5 cols) */}
          <div className="grid gap-8 lg:grid-cols-12">
            {secondary.map((project, i) => {
              const isExpanded = expandedId === project.id;
              const colSpan = isExpanded
                ? "lg:col-span-12"
                : i === 0
                  ? "lg:col-span-7"
                  : "lg:col-span-5";

              return (
                <BlurReveal
                  key={project.id}
                  delay={0.08 + i * 0.08}
                  className={colSpan}
                >
                  <ProjectCard
                    project={project}
                    index={i + 1}
                    total={total}
                    featured={false}
                    isExpanded={isExpanded}
                    onToggle={toggleProject}
                  />
                </BlurReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
