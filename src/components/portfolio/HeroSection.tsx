"use client";

import { ArrowRight } from "lucide-react";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { TextMorph } from "@/components/ui/text-morph";
import { TextEffect } from "@/components/ui/text-effect";
import { Magnetic } from "@/components/ui/magnetic";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="top"
      className="border-b border-stone-800/35 px-6 py-16 dark:border-stone-700/60 md:py-24"
    >
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-12">
        {/* Left: Editorial Intro */}
        <div className="space-y-6 md:col-span-7">
          <div className="flex items-center gap-3 text-lg italic text-[#8c2d2d] dark:text-rose-400">
            <span>Hey, I&apos;m</span>
            <span className="h-[1px] w-14 bg-[#8c2d2d]/70 dark:bg-rose-400/70" />
          </div>

          <TextEffect
            per="word"
            preset="fade-in-blur"
            as="h1"
            className="text-5xl font-bold italic tracking-tight text-stone-900 dark:text-stone-100 sm:text-6xl"
          >
            {PROFILE.name}
          </TextEffect>

          <div className="border-l-2 border-[#8c2d2d] pl-4 dark:border-rose-400">
            <p className="max-w-md text-base italic leading-relaxed text-stone-700 dark:text-stone-300 sm:text-lg">
              {PROFILE.tagline}
            </p>
            <div className="mt-2 flex items-center gap-2 font-mono text-xs text-stone-500 dark:text-stone-400">
              <span>//</span>
              <TextMorph
                words={PROFILE.roles}
                interval={2600}
                morphDuration={550}
              />
            </div>
          </div>

          <div className="pt-2">
            <Magnetic intensity={0.35} range={100}>
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 border border-stone-900 bg-stone-900 px-5 py-2.5 text-sm font-medium text-[#f4efe6] shadow-[2px_2px_0px_#57534e] transition-colors hover:bg-stone-800 dark:border-stone-200 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Right: Minimal Marginalia */}
        <div className="relative flex items-center justify-center md:col-span-5">
          <div className="relative flex h-64 w-full max-w-[300px] items-center justify-center">
            {/* Minimal Center Note */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-stone-500 dark:text-stone-400">
                sketchbook
              </span>
              <AnnotatedText
                variant="underline"
                color="text-[#9f2d2d]"
                delay={0.4}
                className="mt-1 text-lg italic text-stone-800 dark:text-stone-200"
              >
                {PROFILE.handle}
              </AnnotatedText>
            </div>

            {/* Vertical Japanese Marginalia */}
            <span
              style={{ writingMode: "vertical-rl" }}
              className="absolute -right-2 top-8 select-none font-serif text-sm tracking-[0.35em] text-stone-600 dark:text-stone-400"
            >
              また、いつか
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
