"use client";

import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Magnetic } from "@/components/ui/magnetic";
import { Link001 } from "@/components/ui/skiper-ui/skiper40";
import { PROFILE } from "@/data/portfolio";

export function AboutContactSection() {
  return (
    <>
      <section
        id="about"
        className="border-b border-stone-800/25 px-4 py-14 dark:border-stone-700/60 sm:px-6 md:py-20"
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

            <div className="space-y-3.5 text-sm leading-relaxed text-stone-800 dark:text-stone-200 sm:text-base">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-2xl">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              {PROFILE.interests.map((trait) => (
                <span
                  key={trait}
                  className="rounded-full border border-stone-800/80 bg-[#f8f4ec] px-3.5 py-1 text-xs italic text-stone-800 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-200"
                >
                  {trait}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm italic text-stone-800 dark:text-stone-200">
              <Link001 href={PROFILE.liveUrl} className="min-h-[44px]">
                Live Site
              </Link001>
              <Link001 href={PROFILE.repoUrl} className="min-h-[44px]">
                GitHub Repo
              </Link001>
            </div>
          </div>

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

      <footer id="contact" className="px-4 pb-10 pt-14 sm:px-6 md:pt-20">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-end gap-10 md:grid-cols-12">
            <div className="space-y-5 md:col-span-7">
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
                  Open to internships, backend/full-stack projects, and
                  engineering collaborations.
                </p>
                <p className="mt-1 font-mono text-xs text-stone-600 dark:text-stone-400">
                  <a
                    href={PROFILE.email}
                    className="underline decoration-stone-400 underline-offset-4 hover:text-stone-950 dark:hover:text-stone-100"
                  >
                    {PROFILE.emailAddress}
                  </a>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Magnetic intensity={0.3} range={75}>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-stone-800 bg-[#f8f4ec] text-stone-900 transition-colors hover:bg-stone-200/70 dark:border-stone-500 dark:bg-stone-900 dark:text-stone-100"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                </Magnetic>

                <Magnetic intensity={0.3} range={75}>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-stone-800 bg-[#f8f4ec] text-stone-900 transition-colors hover:bg-stone-200/70 dark:border-stone-500 dark:bg-stone-900 dark:text-stone-100"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </Magnetic>

                <Magnetic intensity={0.3} range={75}>
                  <a
                    href={PROFILE.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-stone-800 bg-[#f8f4ec] text-stone-900 transition-colors hover:bg-stone-200/70 dark:border-stone-500 dark:bg-stone-900 dark:text-stone-100"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                </Magnetic>

                <Magnetic intensity={0.3} range={75}>
                  <a
                    href={PROFILE.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X / Twitter"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-stone-800 bg-[#f8f4ec] text-sm font-semibold text-stone-900 transition-colors hover:bg-stone-200/70 dark:border-stone-500 dark:bg-stone-900 dark:text-stone-100"
                  >
                    𝕏
                  </a>
                </Magnetic>

                <Magnetic intensity={0.3} range={75}>
                  <a
                    href={PROFILE.email}
                    aria-label="Email Ayushman Panda"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-stone-800 bg-[#f8f4ec] text-stone-900 transition-colors hover:bg-stone-200/70 dark:border-stone-500 dark:bg-stone-900 dark:text-stone-100"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </Magnetic>
              </div>
            </div>

            <div className="hidden items-center gap-3 pb-4 md:col-span-5 md:flex">
              <span className="h-[1px] flex-1 bg-stone-800/40 dark:bg-stone-600" />
              <span className="text-sm text-stone-800 dark:text-stone-200">
                ✦
              </span>
              <span className="h-[1px] flex-1 bg-stone-800/40 dark:bg-stone-600" />
            </div>
          </div>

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
