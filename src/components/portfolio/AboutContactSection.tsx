"use client";

import { Mail, ArrowUpRight } from "lucide-react";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Magnetic } from "@/components/ui/magnetic";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link001, Link002 } from "@/components/ui/skiper-ui/skiper40";
import { PROFILE } from "@/data/portfolio";

export function AboutContactSection() {
  return (
    <>
      <section
        id="about"
        className="border-b border-zinc-800/70 bg-zinc-950 py-24 md:py-28"
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
              03 / About
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
              Focused on{" "}
              <AnnotatedText
                variant="doubleUnderline"
                color="text-amber-400"
                delay={0.2}
              >
                clean systems
              </AnnotatedText>{" "}
              and tactile UI.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-relaxed text-zinc-300 md:col-span-7">
            <p>
              I build full-stack web applications that feel effortless to use.
              From database schemas and API contracts to shader-backed hero
              surfaces and spring-physics micro-interactions, I care deeply
              about every layer of the stack.
            </p>
            <p className="text-zinc-400">
              Recently I&apos;ve been exploring{" "}
              <AnnotatedText
                variant="wavy"
                color="text-amber-400/80"
                delay={0.3}
              >
                composable UI registries
              </AnnotatedText>
              , WebGL visual storytelling, and AI-assisted developer workflows.
            </p>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-zinc-950 pb-32 pt-24 md:pt-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-8 sm:p-12 md:flex md:items-center md:justify-between">
            <div className="max-w-xl space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
                04 / Contact
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
                Let&apos;s build something{" "}
                <AnnotatedText
                  variant="underline"
                  color="text-amber-400"
                  delay={0.2}
                >
                  memorable
                </AnnotatedText>
                .
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                Have a product idea, engineering challenge, or collaboration in
                mind? Reach out directly or explore my repositories on GitHub.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 md:mt-0">
              <Magnetic intensity={0.45} range={120}>
                <a
                  href={PROFILE.email}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "inline-flex h-12 items-center gap-2 rounded-full bg-zinc-50 px-6 text-sm font-semibold text-zinc-950 hover:bg-amber-300",
                  )}
                >
                  <Mail className="h-4 w-4" />
                  Say Hello
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Magnetic>

              <Link001
                href={PROFILE.github}
                className="text-sm font-medium text-zinc-200 hover:text-amber-300"
              >
                GitHub
              </Link001>
              <Link002
                href="#top"
                className="text-sm font-medium text-zinc-400 hover:text-zinc-100"
              >
                Back to Top
              </Link002>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-zinc-900 pt-8 text-xs text-zinc-500 sm:flex-row">
            <span>
              © {new Date().getFullYear()} {PROFILE.handle}. Built with Next.js,
              Componentry, Skiper UI &amp; Motion Primitives.
            </span>
            <span className="font-mono">{PROFILE.location}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
