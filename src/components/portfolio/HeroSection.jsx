"use client";

import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { TextMorph } from "@/components/ui/text-morph";
import { TextEffect } from "@/components/ui/text-effect";
import { Magnetic } from "@/components/ui/magnetic";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Link001 } from "@/components/ui/skiper-ui/skiper40";
import { BlurReveal } from "@/components/portfolio/MotionPrimitives";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="top"
      className="border-b border-stone-800/20 px-4 py-16 dark:border-stone-700/50 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="max-w-3xl space-y-6">
          <BlurReveal delay={0.02} blur={6} y={10}>
            <div className="flex items-center gap-3 text-base italic text-[#8c2d2d] dark:text-rose-400 sm:text-lg">
              <span>Hey, I&apos;m</span>
              <span className="h-[1px] w-14 bg-[#8c2d2d]/70 dark:bg-rose-400/70" />
            </div>
          </BlurReveal>

          <TextEffect
            per="word"
            preset="fade-in-blur"
            as="h1"
            className="text-4xl font-bold italic tracking-tight text-stone-900 dark:text-[#fbf3e4] sm:text-6xl"
          >
            {PROFILE.name}
          </TextEffect>

          <BlurReveal delay={0.14} blur={8} y={14}>
            <p className="max-w-2xl text-lg font-medium leading-snug text-stone-900 dark:text-stone-100 sm:text-xl">
              Computer Science student building{" "}
              <AnnotatedText variant="underline" color="text-[#9f2d2d]" delay={0.35}>
                full-stack applications
              </AnnotatedText>
              , backend APIs, and reliable web systems.
            </p>
          </BlurReveal>

          <BlurReveal delay={0.22} blur={8} y={14}>
            <div className="rounded-r-xl border-l-2 border-[#8c2d2d]/80 py-1 pl-4 transition-colors hover:border-[#9f2d2d] dark:border-rose-400/80">
              <p className="max-w-xl text-sm leading-relaxed text-stone-700 dark:text-stone-300 sm:text-base">
                {PROFILE.intro}
              </p>
              <div className="mt-2 flex items-center gap-2 font-mono text-xs text-stone-500 dark:text-amber-300/90">
                <span>{"//"}</span>
                <TextMorph
                  words={PROFILE.roles}
                  interval={2600}
                  morphDuration={550}
                />
              </div>
            </div>
          </BlurReveal>

          <BlurReveal delay={0.3} blur={6} y={12}>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Magnetic intensity={0.3} range={100}>
                <a
                  href="#projects"
                  className="smooth-btn inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border border-stone-900 bg-stone-900 px-5 py-2.5 text-sm font-medium text-[#f4efe6] shadow-sm hover:bg-stone-800 dark:border-rose-400/70 dark:bg-gradient-to-r dark:from-rose-500 dark:to-amber-400 dark:font-semibold dark:text-[#141218] dark:hover:brightness-110"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </Magnetic>

              <Magnetic intensity={0.25} range={90}>
                <a
                  href="#contact"
                  className="smooth-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-stone-800/35 bg-[#f8f4ec]/90 px-5 py-2.5 text-sm font-medium text-stone-900 backdrop-blur-sm hover:border-[#9f2d2d]/50 hover:bg-[#fcfaf5] dark:border-stone-600/70 dark:bg-stone-900/80 dark:text-stone-100 dark:hover:border-rose-400/50 dark:hover:bg-stone-800"
                >
                  <Mail className="h-4 w-4" />
                  <span>Contact Me</span>
                </a>
              </Magnetic>

              <div className="flex items-center gap-4 pl-1 text-sm italic text-stone-800 dark:text-stone-200">
                <Link001
                  href={PROFILE.github}
                  className="min-h-[44px] transition-colors hover:text-[#8c2d2d] dark:hover:text-rose-400"
                >
                  <Github className="mr-1.5 h-4 w-4" />
                  GitHub
                </Link001>
                <Link001
                  href={PROFILE.linkedin}
                  className="min-h-[44px] transition-colors hover:text-[#8c2d2d] dark:hover:text-rose-400"
                >
                  <Linkedin className="mr-1.5 h-4 w-4" />
                  LinkedIn
                </Link001>
              </div>
            </div>
          </BlurReveal>
        </div>
      </div>
    </section>
  );
}
