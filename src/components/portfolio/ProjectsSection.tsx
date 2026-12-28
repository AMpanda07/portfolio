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
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Link001 } from "@/components/ui/skiper-ui/skiper40";
import { PROJECTS } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-b-2 border-zinc-900 px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-600">
              fig. 01 — selected builds
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              Sketchbook{" "}
              <AnnotatedText
                variant="underline"
                color="text-rose-600"
                delay={0.2}
              >
                Projects
              </AnnotatedText>
            </h2>
          </div>

          <p className="max-w-sm font-mono text-xs leading-relaxed text-zinc-600">
            Drag cards or use the arrows below to flip through recent work.
          </p>
        </div>

        {/* Motion Primitives Carousel */}
        <div className="relative pb-14">
          <Carousel>
            <CarouselContent className="-ml-5">
              {PROJECTS.map((project, idx) => (
                <CarouselItem
                  key={project.id}
                  className="basis-full pl-5 md:basis-1/2"
                >
                  <article className="flex h-full flex-col justify-between border-2 border-zinc-900 bg-[#fbf9f4] p-6 shadow-[5px_5px_0px_#18181b] transition-transform hover:-translate-y-0.5">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-dashed border-zinc-400 pb-3 font-mono text-xs text-zinc-600">
                        <span className="border border-zinc-900 bg-amber-200 px-2 py-0.5 font-semibold text-zinc-900">
                          #{String(idx + 1).padStart(2, "0")} · {project.category}
                        </span>
                        <span>{project.year}</span>
                      </div>

                      <div>
                        <h3 className="text-xl font-bold tracking-tight text-zinc-900">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                          {project.summary}
                        </p>
                      </div>

                      <ul className="space-y-1.5 border-t border-dashed border-zinc-300 pt-3 font-mono text-xs text-zinc-700">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-rose-600">-&gt;</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-2 border-zinc-900 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-zinc-400 bg-[#f6f3eb] px-2 py-0.5 font-mono text-[11px] text-zinc-800"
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
                            className="inline-flex items-center gap-1.5 border-2 border-zinc-900 bg-zinc-900 px-3 py-1.5 font-mono text-xs font-semibold text-[#f6f3eb] shadow-[2px_2px_0px_#d97706] hover:bg-zinc-800"
                          >
                            <FolderGit2 className="h-3.5 w-3.5" />
                            Source
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </Magnetic>

                        {project.liveUrl && (
                          <Link001
                            href={project.liveUrl}
                            className="font-mono text-xs font-semibold text-zinc-900"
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
              className="left-auto right-0 top-auto -bottom-12 w-auto translate-y-0 justify-end gap-2 px-0"
              classNameButton="rounded-none border-2 border-zinc-900 bg-[#fbf9f4] text-zinc-900 shadow-[2px_2px_0px_#18181b] hover:bg-amber-200 dark:bg-[#fbf9f4]"
            />
            <CarouselIndicator
              className="bottom-[-38px] justify-start"
              classNameButton="h-2.5 w-2.5 rounded-none border border-zinc-900 bg-[#fbf9f4] dark:bg-[#fbf9f4]"
            />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
