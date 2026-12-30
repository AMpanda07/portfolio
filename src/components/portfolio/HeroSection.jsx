"use client";

import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { TextMorph } from "@/components/ui/text-morph";
import { TextEffect } from "@/components/ui/text-effect";
import { Magnetic } from "@/components/ui/magnetic";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Link001 } from "@/components/ui/skiper-ui/skiper40";
import { PROFILE } from "@/data/portfolio";

function SmallSketchMascot() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col items-center gap-1.5 select-none"
    >
      <svg
        viewBox="0 0 96 96"
        fill="none"
        className="h-20 w-20 text-stone-800 dark:text-stone-200 sm:h-24 sm:w-24"
      >
        {/* Sketchy frame */}
        <rect
          x="8"
          y="8"
          width="80"
          height="80"
          rx="10"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          opacity="0.45"
        />
        {/* Small anime-inspired head & hair silhouette */}
        <path
          d="M30 46 C30 30, 66 30, 66 46 C66 60, 58 67, 48 67 C38 67, 30 60, 30 46 Z"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="#f8f4ec"
          className="dark:fill-stone-900"
        />
        {/* Messy anime hair bangs */}
        <path
          d="M28 45 C29 31, 41 24, 52 25 C61 26, 68 33, 68 45 C64 38, 59 36, 55 41 C52 35, 45 35, 41 41 C37 36, 32 38, 28 45 Z"
          fill="currentColor"
        />
        {/* Headphones band + earcups */}
        <path
          d="M27 46 C27 25, 69 25, 69 46"
          stroke="#9f2d2d"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect x="24" y="42" width="6" height="13" rx="2.5" fill="#9f2d2d" />
        <rect x="66" y="42" width="6" height="13" rx="2.5" fill="#9f2d2d" />
        {/* Eyes & small smile */}
        <circle cx="41" cy="50" r="1.8" fill="currentColor" />
        <circle cx="55" cy="50" r="1.8" fill="currentColor" />
        <path
          d="M45 57 Q48 60 51 57"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Collar / hoodie hint */}
        <path
          d="M36 68 Q48 75 60 68"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-mono text-[10px] italic text-stone-500 dark:text-stone-400">
        fig. 00 — sketch
      </span>
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="top"
      className="border-b border-stone-800/35 px-4 py-14 dark:border-stone-700/60 sm:px-6 md:py-20"
    >
      <div className="mx-auto grid max-w-5xl items-end gap-10 md:grid-cols-12">
        <div className="space-y-6 md:col-span-9">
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
            , exploring backend engineering, and integrating AI into practical
            software.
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

        {/* Secondary small anime-inspired virtual character signature */}
        <div className="flex justify-start md:col-span-3 md:justify-end">
          <SmallSketchMascot />
        </div>
      </div>
    </section>
  );
}
