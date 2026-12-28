"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { TextMorph } from "@/components/ui/text-morph";
import { TextEffect } from "@/components/ui/text-effect";
import { Magnetic } from "@/components/ui/magnetic";
import { Link002 } from "@/components/ui/skiper-ui/skiper40";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative border-b-2 border-zinc-900 px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-5xl">
        {/* Raw margin note */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-zinc-400 pb-4 font-mono text-xs text-zinc-600">
          <span>{`// ${PROFILE.name} (${PROFILE.handle}) — sketchbook & index`}</span>
          <span className="inline-flex items-center gap-2 border border-zinc-900 bg-[#fbf9f4] px-2.5 py-1 text-zinc-900 shadow-[2px_2px_0px_#18181b]">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            {PROFILE.availability}
          </span>
        </div>

        <div className="max-w-3xl space-y-8">
          <TextEffect
            per="word"
            preset="slide"
            as="p"
            className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-600"
          >
            fig. 00 — hand-coded software, zero bloat
          </TextEffect>

          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl lg:leading-[1.08]">
            I sketch &amp; ship{" "}
            <AnnotatedText
              variant="underline"
              color="text-rose-600"
              delay={0.25}
              duration={0.7}
            >
              honest
            </AnnotatedText>{" "}
            software with{" "}
            <AnnotatedText
              variant="highlight"
              color="text-amber-300/70"
              delay={0.55}
              duration={0.65}
            >
              tactile
            </AnnotatedText>{" "}
            edges.
          </h1>

          {/* Morphing Role Line */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-sm text-zinc-700 sm:text-base">
            <span>role :=</span>
            <span className="inline-flex min-w-[205px] items-center border-b-2 border-dashed border-zinc-900 pb-0.5 font-semibold text-zinc-950">
              <TextMorph
                words={PROFILE.roles}
                interval={2600}
                morphDuration={580}
              />
            </span>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-zinc-700 sm:text-lg">
            No sterile templates. I build fast full-stack web apps, sharp UI
            systems, and raw interactive experiments that feel{" "}
            <AnnotatedText
              variant="wavy"
              color="text-blue-600"
              delay={0.75}
            >
              alive
            </AnnotatedText>{" "}
            under your cursor.
          </p>

          {/* Magnetic Buttons with hard ink shadows + skiper-ui underline link */}
          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Magnetic intensity={0.4} range={110}>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 border-2 border-zinc-900 bg-zinc-900 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f3eb] shadow-[4px_4px_0px_#d97706] transition-transform active:translate-x-[2px] active:translate-y-[2px]"
              >
                See Selected Work
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </Magnetic>

            <Magnetic intensity={0.35} range={100}>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border-2 border-zinc-900 bg-[#fbf9f4] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-900 shadow-[4px_4px_0px_#18181b] transition-colors hover:bg-amber-200 active:translate-x-[2px] active:translate-y-[2px]"
              >
                Ping Me
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>

            <Link002
              href={PROFILE.github}
              className="font-mono text-xs font-semibold text-zinc-800 hover:text-zinc-950"
            >
              github.com/{PROFILE.handle}
            </Link002>
          </div>
        </div>

        {/* Hand-drawn margin doodle */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 48"
          fill="none"
          className="mt-12 h-10 w-44 text-zinc-500"
        >
          <path
            d="M4 26 C 36 10, 68 38, 102 20 C 128 6, 152 28, 172 18"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="4 4"
          />
          <path
            d="M164 13 L 174 18 L 166 26"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
