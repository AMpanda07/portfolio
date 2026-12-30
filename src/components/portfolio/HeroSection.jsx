"use client";

import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { TextMorph } from "@/components/ui/text-morph";
import { TextEffect } from "@/components/ui/text-effect";
import { Magnetic } from "@/components/ui/magnetic";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Link001 } from "@/components/ui/skiper-ui/skiper40";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="top"
      className="border-b border-stone-800/35 px-4 py-14 dark:border-stone-700/60 sm:px-6 md:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="max-w-3xl space-y-6">
          <div className="flex items-center gap-3 text-base italic text-[#8c2d2d] dark:text-rose-400 sm:text-lg">
            <span>Hey, I&apos;m</span>
            <span className="h-[1px] w-14 bg-[#8c2d2d]/70 dark:bg-rose-400/70" />
          </div>

          <TextEffect
            per="word"
            preset="fade-in-blur"
            as="h1"
            className="text-4xl font-bold italic tracking-tight text-stone-900 dark:text-stone-100 sm:text-6xl"
          >
            {PROFILE.name}
          </TextEffect>

          <p className="max-w-2xl text-lg font-medium leading-snug text-stone-900 dark:text-stone-100 sm:text-xl">
            Computer Science student building{" "}
            <AnnotatedText variant="underline" color="text-[#9f2d2d]" delay={0.3}>
              full-stack applications
            </AnnotatedText>
            , backend APIs, and reliable web systems.
          </p>

          <div className="border-l-2 border-[#8c2d2d] pl-4 dark:border-rose-400">
            <p className="max-w-xl text-sm leading-relaxed text-stone-700 dark:text-stone-300 sm:text-base">
              {PROFILE.intro}
            </p>
            <div className="mt-2 flex items-center gap-2 font-mono text-xs text-stone-500 dark:text-stone-400">
              <span>{"//"}</span>
              <TextMorph
                words={PROFILE.roles}
                interval={2600}
                morphDuration={550}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Magnetic intensity={0.3} range={100}>
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2.5 border border-stone-900 bg-stone-900 px-5 py-2.5 text-sm font-medium text-[#f4efe6] shadow-[2px_2px_0px_#57534e] transition-colors hover:bg-stone-800 dark:border-stone-200 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </Magnetic>

            <Magnetic intensity={0.25} range={90}>
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 border border-stone-800 bg-[#f8f4ec] px-5 py-2.5 text-sm font-medium text-stone-900 transition-colors hover:bg-stone-200/70 dark:border-stone-500 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </a>
            </Magnetic>

            <div className="flex items-center gap-4 pl-1 text-sm italic text-stone-800 dark:text-stone-200">
              <Link001 href={PROFILE.github} className="min-h-[44px]">
                <Github className="mr-1.5 h-4 w-4" />
                GitHub
              </Link001>
              <Link001 href={PROFILE.linkedin} className="min-h-[44px]">
                <Linkedin className="mr-1.5 h-4 w-4" />
                LinkedIn
              </Link001>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
