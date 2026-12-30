"use client";

import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Magnetic } from "@/components/ui/magnetic";
import { Link001 } from "@/components/ui/skiper-ui/skiper40";
import { BlurReveal } from "@/components/portfolio/MotionPrimitives";
import { PROFILE } from "@/data/portfolio";

export function AboutContactSection() {
  return (
    <>
      <section
        id="about"
        className="border-b border-stone-800/20 px-4 py-16 dark:border-stone-700/50 sm:px-6 md:py-20"
      >
        <div className="mx-auto max-w-5xl">
          <BlurReveal className="max-w-3xl space-y-5">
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
                  className="smooth-pill bg-[#f8f4ec]/90 px-3.5 py-1 text-xs italic text-stone-800 dark:bg-stone-900/80 dark:text-stone-200"
                >
                  {trait}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm italic text-stone-800 dark:text-stone-200">
              <Link001
                href={PROFILE.liveUrl}
                className="min-h-[44px] transition-colors hover:text-[#8c2d2d] dark:hover:text-rose-400"
              >
                Live Site
              </Link001>
              <Link001
                href={PROFILE.repoUrl}
                className="min-h-[44px] transition-colors hover:text-[#8c2d2d] dark:hover:text-rose-400"
              >
                GitHub Repo
              </Link001>
            </div>
          </BlurReveal>
        </div>
      </section>

      <footer id="contact" className="px-4 pb-10 pt-16 sm:px-6 md:pt-20">
        <div className="mx-auto max-w-5xl">
          <BlurReveal className="grid items-end gap-10 md:grid-cols-12">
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
                    className="underline decoration-stone-400 underline-offset-4 transition-colors hover:text-[#8c2d2d] hover:decoration-[#8c2d2d] dark:hover:text-rose-400"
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
                    className="smooth-btn inline-flex h-11 w-11 items-center justify-center rounded-xl border border-stone-800/35 bg-[#f8f4ec]/90 text-stone-900 backdrop-blur-sm hover:border-[#9f2d2d]/55 hover:text-[#8c2d2d] dark:border-amber-200/25 dark:bg-[#221d26]/85 dark:text-amber-100 dark:hover:border-amber-300/60 dark:hover:text-amber-300"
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
                    className="smooth-btn inline-flex h-11 w-11 items-center justify-center rounded-xl border border-stone-800/35 bg-[#f8f4ec]/90 text-stone-900 backdrop-blur-sm hover:border-[#9f2d2d]/55 hover:text-[#8c2d2d] dark:border-amber-200/25 dark:bg-[#221d26]/85 dark:text-amber-100 dark:hover:border-amber-300/60 dark:hover:text-amber-300"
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
                    className="smooth-btn inline-flex h-11 w-11 items-center justify-center rounded-xl border border-stone-800/35 bg-[#f8f4ec]/90 text-stone-900 backdrop-blur-sm hover:border-[#9f2d2d]/55 hover:text-[#8c2d2d] dark:border-amber-200/25 dark:bg-[#221d26]/85 dark:text-amber-100 dark:hover:border-amber-300/60 dark:hover:text-amber-300"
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
                    className="smooth-btn inline-flex h-11 w-11 items-center justify-center rounded-xl border border-stone-800/35 bg-[#f8f4ec]/90 text-sm font-semibold text-stone-900 backdrop-blur-sm hover:border-[#9f2d2d]/55 hover:text-[#8c2d2d] dark:border-teal-300/25 dark:bg-[#1c2124]/85 dark:text-teal-100 dark:hover:border-teal-300/60 dark:hover:text-teal-300"
                  >
                    𝕏
                  </a>
                </Magnetic>

                <Magnetic intensity={0.3} range={75}>
                  <a
                    href={PROFILE.email}
                    aria-label="Email Ayushman Panda"
                    className="smooth-btn inline-flex h-11 w-11 items-center justify-center rounded-xl border border-stone-800/35 bg-[#f8f4ec]/90 text-stone-900 backdrop-blur-sm hover:border-[#9f2d2d]/55 hover:text-[#8c2d2d] dark:border-amber-200/25 dark:bg-[#221d26]/85 dark:text-amber-100 dark:hover:border-amber-300/60 dark:hover:text-amber-300"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </Magnetic>
              </div>
            </div>

            <div className="hidden items-center gap-3 pb-4 md:col-span-5 md:flex">
              <span className="h-[1px] flex-1 bg-stone-800/30 dark:bg-stone-600/70" />
              <span className="text-sm text-stone-800 dark:text-stone-200">
                ✦
              </span>
              <span className="h-[1px] flex-1 bg-stone-800/30 dark:bg-stone-600/70" />
            </div>
          </BlurReveal>

          <BlurReveal delay={0.1}>
            <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-stone-800/20 pt-5 text-xs italic text-stone-600 dark:border-stone-700/50 dark:text-stone-400 sm:flex-row">
              <span>© 2026 Ayushman Panda. All rights reserved.</span>
              <span className="inline-flex items-center gap-1.5">
                Keep Going... <span>✦</span>
              </span>
            </div>
          </BlurReveal>
        </div>
      </footer>
    </>
  );
}
