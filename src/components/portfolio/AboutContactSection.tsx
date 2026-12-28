"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Magnetic } from "@/components/ui/magnetic";
import { PROFILE } from "@/data/portfolio";

export function AboutContactSection() {
  return (
    <>
      {/* About Me (No Character Illustration) */}
      <section
        id="about"
        className="border-b border-stone-800/25 px-6 py-16 dark:border-stone-700/60 md:py-20"
      >
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-12">
          <div className="space-y-5 md:col-span-9">
            <h2 className="text-3xl font-semibold italic tracking-tight text-stone-900 dark:text-stone-100">
              <AnnotatedText
                variant="underline"
                color="text-[#9f2d2d]"
                delay={0.2}
              >
                About Me
              </AnnotatedText>
            </h2>

            <p className="max-w-2xl text-base italic leading-relaxed text-stone-800 dark:text-stone-200">
              {PROFILE.about}
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              {PROFILE.traits.map((trait) => (
                <span
                  key={trait}
                  className="rounded-full border border-stone-800/80 bg-[#f8f4ec] px-3.5 py-1 text-xs italic text-stone-800 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-200"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>

          {/* Tilted Marginalia Stamp */}
          <div className="flex justify-start md:col-span-3 md:justify-end">
            <div className="-rotate-6 select-none text-center">
              <p className="text-lg font-semibold italic leading-tight text-stone-800 dark:text-stone-200">
                Dream Big
                <br />
                <AnnotatedText
                  variant="underline"
                  color="text-[#9f2d2d]"
                  delay={0.35}
                >
                  Code Harder
                </AnnotatedText>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Get In Touch + Footer */}
      <footer id="contact" className="px-6 pb-10 pt-16 md:pt-20">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-end gap-10 md:grid-cols-12">
            <div className="space-y-5 md:col-span-6">
              <div>
                <h2 className="text-3xl font-semibold italic tracking-tight text-stone-900 dark:text-stone-100">
                  <AnnotatedText
                    variant="underline"
                    color="text-[#9f2d2d]"
                    delay={0.2}
                  >
                    Get In Touch
                  </AnnotatedText>
                </h2>
                <p className="mt-2 text-sm italic text-stone-700 dark:text-stone-300">
                  Let&apos;s connect! Feel free to reach out.
                </p>
              </div>

              <div className="flex items-center gap-3.5">
                <Magnetic intensity={0.35} range={75}>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-stone-800 bg-[#f8f4ec] text-stone-900 transition-colors hover:bg-stone-200/70 dark:border-stone-500 dark:bg-stone-900 dark:text-stone-100"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                </Magnetic>

                <Magnetic intensity={0.35} range={75}>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-stone-800 bg-[#f8f4ec] text-stone-900 transition-colors hover:bg-stone-200/70 dark:border-stone-500 dark:bg-stone-900 dark:text-stone-100"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </Magnetic>

                <Magnetic intensity={0.35} range={75}>
                  <a
                    href={PROFILE.email}
                    aria-label="Email"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-stone-800 bg-[#f8f4ec] text-stone-900 transition-colors hover:bg-stone-200/70 dark:border-stone-500 dark:bg-stone-900 dark:text-stone-100"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </Magnetic>

                <Magnetic intensity={0.35} range={75}>
                  <a
                    href={PROFILE.x}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-stone-800 bg-[#f8f4ec] text-sm font-semibold text-stone-900 transition-colors hover:bg-stone-200/70 dark:border-stone-500 dark:bg-stone-900 dark:text-stone-100"
                  >
                    𝕏
                  </a>
                </Magnetic>
              </div>
            </div>

            {/* Sparkle Divider */}
            <div className="hidden items-center gap-3 pb-4 md:col-span-6 md:flex">
              <span className="h-[1px] flex-1 bg-stone-800/40 dark:bg-stone-600" />
              <span className="text-sm text-stone-800 dark:text-stone-200">
                ✦
              </span>
              <span className="h-[1px] flex-1 bg-stone-800/40 dark:bg-stone-600" />
            </div>
          </div>

          {/* Bottom Copyright Row */}
          <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-stone-800/35 pt-5 text-xs italic text-stone-600 dark:border-stone-700/60 dark:text-stone-400 sm:flex-row">
            <span>© 2026 Ayushman Panda. All rights reserved.</span>
            <span className="inline-flex items-center gap-1.5">
              Keep Going... <span>✦</span>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
