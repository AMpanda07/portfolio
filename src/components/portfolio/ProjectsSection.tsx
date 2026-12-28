"use client";

import { ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNavigation,
} from "@/components/ui/carousel";
import { Magnetic } from "@/components/ui/magnetic";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Link001 } from "@/components/ui/skiper-ui/skiper40";
import { PROJECTS, PROFILE } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-b border-stone-800/25 px-6 py-16 dark:border-stone-700/60 md:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex items-baseline justify-between gap-4 border-b border-stone-800/20 pb-3 dark:border-stone-700/60">
          <h2 className="text-3xl font-semibold italic tracking-tight text-stone-900 dark:text-stone-100">
            <AnnotatedText
              variant="underline"
              color="text-[#9f2d2d]"
              delay={0.2}
            >
              My Projects
            </AnnotatedText>
          </h2>

          <Link001
            href={PROFILE.github}
            className="text-sm italic text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-stone-100"
          >
            View All
          </Link001>
        </div>

        {/* Motion Primitives Carousel */}
        <div className="relative">
          <Carousel>
            <CarouselContent className="-ml-6">
              {PROJECTS.map((project) => (
                <CarouselItem
                  key={project.id}
                  className="basis-full pl-6 md:basis-1/3"
                >
                  <article className="group relative flex h-full min-h-[210px] flex-col justify-between border border-stone-800/80 bg-[#f8f4ec]/70 p-5 transition-colors hover:bg-[#fcfaf5] dark:border-stone-600 dark:bg-stone-900/50 dark:hover:bg-stone-900">
                    <div className="border-l-2 border-stone-800/70 pl-3.5 dark:border-stone-400">
                      <h3 className="text-xl font-semibold italic tracking-tight text-stone-900 dark:text-stone-100">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm italic leading-relaxed text-stone-700 dark:text-stone-300">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-end justify-between gap-3">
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

                      <Magnetic intensity={0.35} range={70}>
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${project.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center text-stone-800 transition-transform group-hover:translate-x-0.5 dark:text-stone-200"
                        >
                          <ArrowRight className="h-4 w-4" />
                        </a>
                      </Magnetic>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselNavigation
              className="left-auto right-0 top-auto -bottom-11 w-auto translate-y-0 justify-end gap-2 px-0 md:hidden"
              classNameButton="border border-stone-800 bg-[#f8f4ec] text-stone-900 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-100"
            />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
