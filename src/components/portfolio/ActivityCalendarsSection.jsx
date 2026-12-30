"use client";

import { useMemo, useState } from "react";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Link001 } from "@/components/ui/skiper-ui/skiper40";
import { BlurReveal } from "@/components/portfolio/MotionPrimitives";
import { PROFILE } from "@/data/portfolio";
import { useGitHubActivity } from "@/hooks/useGitHubActivity";
import { useLeetCodeStats } from "@/hooks/useLeetCodeStats";
import { formatLastUpdated } from "@/services/cacheService";

const GITHUB_LEVEL_CLASSES = {
  0: "bg-stone-200/80 dark:bg-stone-800/80",
  1: "bg-[#f0cfc9] dark:bg-[#4c1d1d]",
  2: "bg-[#dc968e] dark:bg-[#752626]",
  3: "bg-[#be554e] dark:bg-[#a63434]",
  4: "bg-[#8c2d2d] dark:bg-[#d95b5b]",
};

const LEETCODE_LEVEL_CLASSES = {
  0: "bg-stone-200/80 dark:bg-stone-800/80",
  1: "bg-[#f4e0b5] dark:bg-[#4a3814]",
  2: "bg-[#e5be70] dark:bg-[#75561a]",
  3: "bg-[#c98b27] dark:bg-[#a87720]",
  4: "bg-[#8c580a] dark:bg-[#e3a73b]",
};

function HeatmapSkeleton() {
  return (
    <div aria-label="Loading activity heatmap" className="space-y-3">
      <div className="h-[96px] w-full animate-pulse rounded-lg border border-dashed border-stone-300 bg-stone-200/50 dark:border-stone-700 dark:bg-stone-800/40" />
      <div className="flex justify-between">
        <span className="h-3 w-40 animate-pulse rounded bg-stone-200/70 dark:bg-stone-800/60" />
        <span className="h-3 w-24 animate-pulse rounded bg-stone-200/70 dark:bg-stone-800/60" />
      </div>
    </div>
  );
}

function HeatmapGrid({ days, palette, unitLabel }) {
  const [hovered, setHovered] = useState(null);
  const displayDays = useMemo(() => days.slice(-364), [days]);

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto pb-1">
        <div className="grid w-max grid-flow-col grid-rows-7 gap-[3px]">
          {displayDays.map((day) => (
            <button
              key={day.date}
              type="button"
              onMouseEnter={() => setHovered(day)}
              onFocus={() => setHovered(day)}
              onMouseLeave={() => setHovered(null)}
              aria-label={`${day.date}: ${day.count} ${unitLabel}`}
              className={`h-[10px] w-[10px] rounded-[2px] border border-stone-900/10 transition-all duration-150 hover:scale-150 hover:ring-1 hover:ring-stone-900/30 dark:border-stone-100/10 dark:hover:ring-stone-100/30 ${palette[day.level] ?? palette[0]}`}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-stone-600 dark:text-stone-400">
        <span className="transition-all duration-200">
          {hovered
            ? `${hovered.date} — ${hovered.count} ${unitLabel}`
            : `Hover or focus a cell to inspect daily ${unitLabel}`}
        </span>

        <div className="flex items-center gap-1.5">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <span
              key={lvl}
              className={`inline-block h-[10px] w-[10px] rounded-[2px] border border-stone-900/10 ${palette[lvl]}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}

function ActivityCard({
  title,
  handle,
  profileUrl,
  summaryText,
  unitLabel,
  palette,
  state,
}) {
  const { data, status, lastUpdated } = state;
  const formattedTime = formatLastUpdated(lastUpdated);

  return (
    <div className="sketch-card p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-stone-300/90 pb-3 dark:border-stone-700/80">
        <div className="flex flex-wrap items-baseline gap-3">
          <h3 className="text-lg font-semibold italic text-stone-900 dark:text-stone-100">
            {title}
          </h3>
          <span className="font-mono text-xs text-stone-600 dark:text-stone-400">
            {summaryText}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {status === "refreshing" && data && (
            <span
              aria-live="polite"
              className="font-mono text-[11px] text-stone-500 dark:text-stone-400"
            >
              Updating...
            </span>
          )}
          {status === "stale-error" && data && (
            <span
              aria-live="polite"
              className="font-mono text-[11px] text-[#8c2d2d] dark:text-rose-400"
            >
              Showing last saved data
            </span>
          )}
          {formattedTime && (
            <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
              Updated {formattedTime}
            </span>
          )}

          <Link001
            href={profileUrl}
            className="font-mono text-xs text-stone-700 transition-colors hover:text-[#8c2d2d] dark:text-stone-300 dark:hover:text-rose-400"
          >
            @{handle}
          </Link001>
        </div>
      </div>

      {status === "loading" && !data && <HeatmapSkeleton />}

      {status === "error" && !data && (
        <p className="rounded-lg border border-dashed border-stone-400/70 bg-[#f4efe6]/70 px-4 py-6 font-mono text-xs text-stone-600 dark:border-stone-700 dark:bg-stone-950/40 dark:text-stone-400">
          Activity data is temporarily unavailable. It will update automatically
          once the upstream API responds.
        </p>
      )}

      {data && (
        <HeatmapGrid
          days={data.contributions}
          palette={palette}
          unitLabel={unitLabel}
        />
      )}
    </div>
  );
}

export function ActivityCalendarsSection() {
  const github = useGitHubActivity(PROFILE.handle);
  const leetcode = useLeetCodeStats(PROFILE.leetcodeUsername);

  const githubSummary = github.data
    ? `${github.data.total} contributions`
    : github.status === "loading"
      ? "loading..."
      : "unavailable";

  const leetcodeSummary = leetcode.data
    ? `${leetcode.data.total} submissions · ${leetcode.data.totalActiveDays} active days · ${leetcode.data.streak}d streak`
    : leetcode.status === "loading"
      ? "loading..."
      : "unavailable";

  return (
    <section
      id="activity"
      className="border-b border-stone-800/20 px-4 py-16 dark:border-stone-700/50 sm:px-6 md:py-20"
    >
      <div className="mx-auto max-w-5xl space-y-10">
        <BlurReveal className="flex flex-wrap items-baseline justify-between gap-4 border-b border-stone-800/15 pb-3 dark:border-stone-700/50">
          <h2 className="text-3xl font-semibold italic tracking-tight text-stone-900 dark:text-stone-100">
            <AnnotatedText variant="underline" color="text-[#9f2d2d]" delay={0.2}>
              Coding Activity
            </AnnotatedText>
          </h2>
          <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
            last 12 months
          </span>
        </BlurReveal>

        <div className="space-y-6">
          <BlurReveal delay={0.05}>
            <ActivityCard
              title="GitHub Contributions"
              handle={PROFILE.handle}
              profileUrl={PROFILE.github}
              summaryText={githubSummary}
              unitLabel="contributions"
              palette={GITHUB_LEVEL_CLASSES}
              state={github}
            />
          </BlurReveal>

          <BlurReveal delay={0.12}>
            <ActivityCard
              title="LeetCode Submissions"
              handle={PROFILE.leetcodeUsername}
              profileUrl={PROFILE.leetcode}
              summaryText={leetcodeSummary}
              unitLabel="submissions"
              palette={LEETCODE_LEVEL_CLASSES}
              state={leetcode}
            />
          </BlurReveal>
        </div>
      </div>
    </section>
  );
}
