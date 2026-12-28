"use client";

import { ArrowUpRight, FolderGit2 } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNavigation,
  CarouselIndicator,
} from "@/components/ui/carousel";
import { Magnetic } from "@/components/ui/magnetic";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Link001 } from "@/components/ui/skiper-ui/skiper40";
import { PROJECTS } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative border-b border-zinc-800/70 bg-zinc-950 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
              01 / Selected Work
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
              Featured{" "}
              <AnnotatedText
                variant="underline"
                color="text-amber-400"
                delay={0.2}
              >
                Projects
              </AnnotatedText>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Swipe or use the magnetic carousel controls to browse recent builds
            across design engineering, full-stack platforms, and applied ML.
          </p>
        </div>

        {/* Motion Primitives Carousel */}
        <div className="relative pb-12">
          <Carousel>
            <CarouselContent className="-ml-4">
              {PROJECTS.map((project) => (
                <CarouselItem
                  key={project.id}
                  className="basis-full pl-4 md:basis-1/2"
                >
                  <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-7 transition-colors hover:border-zinc-700">
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent} opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
                    />

                    <div className="relative z-10 space-y-5">
                      <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                        <span className="rounded-full border border-zinc-800 bg-zinc-950/70 px-3 py-1 text-zinc-300">
                          {project.category}
                        </span>
                        <span>{project.year}</span>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                          {project.summary}
                        </p>
                      </div>

                      <ul className="space-y-1.5 border-t border-zinc-800/80 pt-4 text-xs text-zinc-400">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800/80 pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-zinc-950/80 px-2 py-1 font-mono text-[11px] text-zinc-300 ring-1 ring-zinc-800"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3">
                        <Magnetic intensity={0.35} range={90}>
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className={cn(
                              buttonVariants({ variant: "outline", size: "sm" }),
                              "inline-flex items-center gap-1.5 rounded-full border-zinc-700 bg-zinc-950/80 text-xs text-zinc-100 hover:border-amber-400/60 hover:text-amber-300",
                            )}
                          >
                            <FolderGit2 className="h-3.5 w-3.5" />
                            Source
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </Magnetic>

                        {project.liveUrl && (
                          <Link001
                            href={project.liveUrl}
                            className="text-xs font-medium text-amber-300"
                          >
                            Live
                          </Link001>
                        )}
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselNavigation
              alwaysShow
              className="left-auto right-0 top-auto -bottom-12 w-auto justify-end gap-2 px-0 translate-y-0"
              classNameButton="border border-zinc-800 bg-zinc-900 text-zinc-100 hover:border-amber-400/60 hover:bg-zinc-800 dark:bg-zinc-900"
            />
            <CarouselIndicator
              className="bottom-[-40px] justify-start"
              classNameButton="bg-zinc-700 dark:bg-zinc-700 data-[active]:bg-amber-400"
            />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
