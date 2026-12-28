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
      className="border-b border-dashed border-zinc-300 px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <div className="max-w-2xl space-y-7">
          <TextEffect
            per="word"
            preset="slide"
            as="p"
            className="font-mono text-xs text-zinc-500"
          >
            {`${PROFILE.name} — ${PROFILE.handle}`}
          </TextEffect>

          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl lg:leading-[1.12]">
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
              color="text-amber-300/60"
              delay={0.55}
              duration={0.65}
            >
              tactile
            </AnnotatedText>{" "}
            edges.
          </h1>

          {/* Morphing Role Line */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-sm text-zinc-600">
            <span>role:</span>
            <span className="inline-flex min-w-[200px] items-center border-b border-dashed border-zinc-500 pb-0.5 font-medium text-zinc-900">
              <TextMorph
                words={PROFILE.roles}
                interval={2600}
                morphDuration={580}
              />
            </span>
          </div>

          <p className="max-w-xl text-base leading-7 text-zinc-700">
            No sterile templates. I build fast full-stack web apps, sharp UI
            systems, and raw interactive experiments that feel{" "}
            <AnnotatedText variant="wavy" color="text-blue-600" delay={0.75}>
              alive
            </AnnotatedText>{" "}
            under your cursor.
          </p>

          {/* Minimal Magnetic Buttons + skiper-ui underline link */}
          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Magnetic intensity={0.35} range={100}>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 border border-zinc-900 bg-zinc-900 px-4 py-2.5 font-mono text-xs text-[#faf8f2] transition-colors hover:bg-zinc-800"
              >
                selected work
                <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>

            <Magnetic intensity={0.3} range={90}>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-zinc-900 bg-[#faf8f2] px-4 py-2.5 font-mono text-xs text-zinc-900 transition-colors hover:bg-zinc-100"
              >
                ping me
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>

            <Link002
              href={PROFILE.github}
              className="font-mono text-xs text-zinc-700 hover:text-zinc-950"
            >
              github.com/{PROFILE.handle}
            </Link002>
          </div>
        </div>
      </div>
    </section>
  );
}
