"use client";

import { Mail, ArrowUpRight } from "lucide-react";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Magnetic } from "@/components/ui/magnetic";
import { Link001, Link002 } from "@/components/ui/skiper-ui/skiper40";
import { PROFILE } from "@/data/portfolio";

export function AboutContactSection() {
  return (
    <>
      <section
        id="about"
        className="border-b-2 border-zinc-900 px-6 py-20 md:py-24"
      >
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-12">
          <div className="space-y-2 md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-600">
              fig. 03 — margin notes
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              Less gloss, more{" "}
              <AnnotatedText
                variant="doubleUnderline"
                color="text-rose-600"
                delay={0.2}
              >
                signal
              </AnnotatedText>
              .
            </h2>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-zinc-800 md:col-span-7">
            <p>
              I like software that feels like a well-used notebook—fast to
              open, honest in structure, and built to last. From backend APIs
              and databases to spring-physics interactions, I care about the
              craft in every layer.
            </p>
            <p className="text-zinc-700">
              Lately I&apos;ve been experimenting with{" "}
              <AnnotatedText
                variant="wavy"
                color="text-blue-600"
                delay={0.3}
              >
                composable registries
              </AnnotatedText>
              , hand-drawn vector UI, and minimal developer tooling.
            </p>
          </div>
        </div>
      </section>

      <footer id="contact" className="px-6 pb-32 pt-20 md:pt-24">
        <div className="mx-auto max-w-5xl">
          <div className="border-2 border-zinc-900 bg-[#fbf9f4] p-8 shadow-[6px_6px_0px_#18181b] sm:p-10 md:flex md:items-center md:justify-between">
            <div className="max-w-lg space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-600">
                fig. 04 — say hello
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
                Got an idea to{" "}
                <AnnotatedText
                  variant="underline"
                  color="text-rose-600"
                  delay={0.2}
                >
                  sketch out
                </AnnotatedText>
                ?
              </h2>
              <p className="text-sm leading-relaxed text-zinc-700">
                Drop an email or browse the code directly on GitHub.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5 md:mt-0">
              <Magnetic intensity={0.4} range={110}>
                <a
                  href={PROFILE.email}
                  className="inline-flex items-center gap-2 border-2 border-zinc-900 bg-amber-300 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-zinc-900 shadow-[4px_4px_0px_#18181b] transition-transform hover:bg-amber-200 active:translate-x-[2px] active:translate-y-[2px]"
                >
                  <Mail className="h-4 w-4" />
                  Send Note
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Magnetic>

              <Link001
                href={PROFILE.github}
                className="font-mono text-xs font-semibold text-zinc-900"
              >
                GitHub
              </Link001>
              <Link002
                href="#top"
                className="font-mono text-xs font-semibold text-zinc-600 hover:text-zinc-900"
              >
                Top
              </Link002>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-dashed border-zinc-400 pt-6 font-mono text-xs text-zinc-600 sm:flex-row">
            <span>
              {PROFILE.handle} — built with Componentry, Skiper UI &amp; Motion
              Primitives
            </span>
            <span>{PROFILE.location}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
