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
      className="border-b border-dashed border-zinc-300 px-6 py-16 md:py-20"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div className="space-y-1.5">
            <p className="font-mono text-xs text-zinc-500">01 / work</p>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
              Selected{" "}
              <AnnotatedText
                variant="underline"
                color="text-rose-600"
                delay={0.2}
              >
                Projects
              </AnnotatedText>
            </h2>
          </div>

          <p className="font-mono text-xs text-zinc-500">
            drag or use arrows to flip pages
          </p>
        </div>

        {/* Motion Primitives Carousel */}
        <div className="relative pb-12">
          <Carousel>
            <CarouselContent className="-ml-5">
              {PROJECTS.map((project, idx) => (
                <CarouselItem
                  key={project.id}
                  className="basis-full pl-5 md:basis-1/2"
                >
                  <article className="flex h-full flex-col justify-between border border-zinc-900/80 bg-[#fcfbf7] p-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-dashed border-zinc-300 pb-2.5 font-mono text-xs text-zinc-500">
                        <span>
                          #{String(idx + 1).padStart(2, "0")} · {project.category}
                        </span>
                        <span>{project.year}</span>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold tracking-tight text-zinc-900">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                          {project.summary}
                        </p>
                      </div>

                      <ul className="space-y-1 border-t border-dashed border-zinc-300 pt-3 font-mono text-xs text-zinc-600">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-rose-600">-</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-zinc-300 px-2 py-0.5 font-mono text-[11px] text-zinc-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3">
                        <Magnetic intensity={0.3} range={80}>
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 border border-zinc-900 bg-zinc-900 px-3 py-1 font-mono text-xs text-[#faf8f2] hover:bg-zinc-800"
                          >
                            <FolderGit2 className="h-3 w-3" />
                            source
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </Magnetic>

                        {project.liveUrl && (
                          <Link001
                            href={project.liveUrl}
                            className="font-mono text-xs text-zinc-900"
                          >
                            live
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
              className="left-auto right-0 top-auto -bottom-11 w-auto translate-y-0 justify-end gap-2 px-0"
              classNameButton="rounded-none border border-zinc-900 bg-[#fcfbf7] text-zinc-900 hover:bg-zinc-100 dark:bg-[#fcfbf7]"
            />
            <CarouselIndicator
              className="bottom-[-34px] justify-start"
              classNameButton="h-2 w-2 rounded-none border border-zinc-800 bg-[#fcfbf7] dark:bg-[#fcfbf7]"
            />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
