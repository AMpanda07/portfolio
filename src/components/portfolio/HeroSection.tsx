"use client";

import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import HeroGeometric from "@/components/ui/hero-geometric";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { TextMorph } from "@/components/ui/text-morph";
import { TextEffect } from "@/components/ui/text-effect";
import { Magnetic } from "@/components/ui/magnetic";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link002 } from "@/components/ui/skiper-ui/skiper40";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-4rem)] w-full items-center overflow-hidden border-b border-zinc-800/70 bg-zinc-950"
    >
      {/* WebGL Dithered Shader Backdrop from @componentry/hero-geometric */}
      <div className="pointer-events-none absolute inset-0 opacity-55">
        <HeroGeometric
          color1="#1e293b"
          color2="#09090b"
          speed={0.65}
          className="min-h-full bg-zinc-950"
        />
      </div>

      {/* Subtle radial & bottom vignette for high-contrast editorial legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,0.08),transparent_48%),linear-gradient(to_bottom,rgba(9,9,11,0.25),rgba(9,9,11,0.92))]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
        <div className="max-w-3xl space-y-8">
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{PROFILE.availability}</span>
          </div>

          {/* Animated Hero Headline */}
          <div className="space-y-4">
            <TextEffect
              per="word"
              preset="fade-in-blur"
              as="p"
              className="font-mono text-xs uppercase tracking-[0.22em] text-amber-300/90"
            >
              {`${PROFILE.name} (${PROFILE.handle}) — Portfolio 2026`}
            </TextEffect>

            <h1 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-6xl lg:text-7xl lg:leading-[1.06]">
              Designing &amp; engineering{" "}
              <AnnotatedText
                variant="underline"
                color="text-amber-400"
                delay={0.35}
                duration={0.75}
              >
                expressive
              </AnnotatedText>{" "}
              software for the{" "}
              <AnnotatedText
                variant="highlight"
                color="text-amber-400/25"
                delay={0.65}
                duration={0.65}
              >
                modern web
              </AnnotatedText>
              .
            </h1>
          </div>

          {/* Morphing Role Line */}
          <div className="flex flex-wrap items-center gap-2.5 text-lg text-zinc-300 sm:text-xl">
            <Sparkles className="h-4 w-4 text-amber-400" />
            <span className="text-zinc-400">Currently building as a</span>
            <span className="inline-flex min-w-[210px] items-center font-mono text-base font-medium text-zinc-100 sm:text-lg">
              <TextMorph
                words={PROFILE.roles}
                interval={2600}
                morphDuration={620}
                className="text-amber-300"
              />
            </span>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            I craft fast, resilient full-stack products and tactile interfaces—blending
            clean system architecture with GPU-accelerated motion and thoughtful
            typography.
          </p>

          {/* Magnetic CTA Buttons (motion-primitives) + Animated Underline Link (skiper-ui) */}
          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Magnetic intensity={0.45} range={120}>
              <a
                href="#projects"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "inline-flex h-12 items-center gap-2 rounded-full bg-zinc-50 px-6 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-300",
                )}
              >
                Explore Selected Work
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </Magnetic>

            <Magnetic intensity={0.35} range={100}>
              <a
                href="#contact"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "inline-flex h-12 items-center gap-2 rounded-full border-zinc-700/80 bg-zinc-900/60 px-6 text-sm font-medium text-zinc-100 backdrop-blur-sm hover:border-amber-400/60 hover:bg-zinc-900 hover:text-amber-200",
                )}
              >
                Start a Conversation
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>

            <Link002
              href={PROFILE.github}
              className="ml-1 text-sm font-medium text-zinc-300 hover:text-amber-300"
            >
              github.com/{PROFILE.handle}
            </Link002>
          </div>
        </div>
      </div>
    </section>
  );
}
