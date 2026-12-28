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
        className="border-b border-dashed border-zinc-300 px-6 py-16 md:py-20"
      >
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-12">
          <div className="space-y-1.5 md:col-span-5">
            <p className="font-mono text-xs text-zinc-500">03 / notes</p>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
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

          <div className="space-y-4 text-base leading-7 text-zinc-800 md:col-span-7">
            <p>
              I like software that feels like a well-used notebook—fast to
              open, honest in structure, and built to last. From backend APIs
              and databases to spring-physics interactions, I care about the
              craft in every layer.
            </p>
            <p className="text-zinc-700">
              Lately I&apos;ve been experimenting with{" "}
              <AnnotatedText variant="wavy" color="text-blue-600" delay={0.3}>
                composable registries
              </AnnotatedText>
              , hand-drawn vector UI, and minimal developer tooling.
            </p>
          </div>
        </div>
      </section>

      <footer id="contact" className="px-6 pb-28 pt-16 md:pt-20">
        <div className="mx-auto max-w-4xl">
          <div className="border border-zinc-900/80 bg-[#fcfbf7] p-7 sm:p-9 md:flex md:items-center md:justify-between">
            <div className="max-w-md space-y-2">
              <p className="font-mono text-xs text-zinc-500">04 / ping</p>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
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

            <div className="mt-6 flex flex-wrap items-center gap-5 md:mt-0">
              <Magnetic intensity={0.35} range={100}>
                <a
                  href={PROFILE.email}
                  className="inline-flex items-center gap-2 border border-zinc-900 bg-zinc-900 px-4 py-2.5 font-mono text-xs text-[#faf8f2] transition-colors hover:bg-zinc-800"
                >
                  <Mail className="h-3.5 w-3.5" />
                  send note
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </Magnetic>

              <Link001
                href={PROFILE.github}
                className="font-mono text-xs text-zinc-900"
              >
                github
              </Link001>
              <Link002
                href="#top"
                className="font-mono text-xs text-zinc-600 hover:text-zinc-900"
              >
                top
              </Link002>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-2 font-mono text-xs text-zinc-500 sm:flex-row">
            <span>{PROFILE.handle} — notebook portfolio</span>
            <span>{PROFILE.location}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
