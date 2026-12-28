"use client";

import { useEffect, useMemo, useState } from "react";
import { AnnotatedText } from "@/components/ui/annotated-text";
import { Link001 } from "@/components/ui/skiper-ui/skiper40";
import { PROFILE } from "@/data/portfolio";

interface CalendarDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GitHubResponse {
  total: number;
  contributions: CalendarDay[];
  error?: string;
}

interface LeetCodeResponse {
  total: number;
  streak: number;
  totalActiveDays: number;
  contributions: CalendarDay[];
  error?: string;
}

const GITHUB_LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-stone-200/80 dark:bg-stone-800/80",
  1: "bg-[#f0cfc9] dark:bg-[#4c1d1d]",
  2: "bg-[#dc968e] dark:bg-[#752626]",
  3: "bg-[#be554e] dark:bg-[#a63434]",
  4: "bg-[#8c2d2d] dark:bg-[#d95b5b]",
};

const LEETCODE_LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-stone-200/80 dark:bg-stone-800/80",
  1: "bg-[#f4e0b5] dark:bg-[#4a3814]",
  2: "bg-[#e5be70] dark:bg-[#75561a]",
  3: "bg-[#c98b27] dark:bg-[#a87720]",
  4: "bg-[#8c580a] dark:bg-[#e3a73b]",
};

function buildEmptyYear(): CalendarDay[] {
  const days: CalendarDay[] = [];
  const today = new Date();
  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    days.push({
      date: d.toISOString().slice(0, 10),
      count: 0,
      level: 0,
    });
  }
  return days;
}

function HeatmapGrid({
  days,
  palette,
  unitLabel,
  loading,
}: {
  days: CalendarDay[];
  palette: Record<0 | 1 | 2 | 3 | 4, string>;
  unitLabel: string;
  loading: boolean;
}) {
  const [hovered, setHovered] = useState<CalendarDay | null>(null);
  const displayDays = useMemo(
    () => (days.length > 0 ? days.slice(-364) : buildEmptyYear()),
    [days],
  );

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto pb-1">
        <div
          className={`grid w-max grid-flow-col grid-rows-7 gap-[3px] ${
            loading ? "animate-pulse opacity-60" : ""
          }`}
        >
          {displayDays.map((day) => (
            <button
              key={day.date}
              type="button"
              onMouseEnter={() => setHovered(day)}
              onFocus={() => setHovered(day)}
              onMouseLeave={() => setHovered(null)}
              aria-label={`${day.date}: ${day.count} ${unitLabel}`}
              className={`h-[10px] w-[10px] rounded-[2px] border border-stone-900/10 transition-transform hover:scale-125 dark:border-stone-100/10 ${palette[day.level]}`}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-stone-600 dark:text-stone-400">
        <span>
          {hovered
            ? `${hovered.date} — ${hovered.count} ${unitLabel}`
            : `Hover a cell to inspect daily ${unitLabel}`}
        </span>

        <div className="flex items-center gap-1.5">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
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

export function ActivityCalendarsSection() {
  const [github, setGithub] = useState<GitHubResponse>({
    total: 0,
    contributions: [],
  });
  const [leetcode, setLeetcode] = useState<LeetCodeResponse>({
    total: 0,
    streak: 0,
    totalActiveDays: 0,
    contributions: [],
  });
  const [loadingGh, setLoadingGh] = useState(true);
  const [loadingLc, setLoadingLc] = useState(true);

  useEffect(() => {
    let active = true;

    fetch(`/api/github-calendar?username=${encodeURIComponent(PROFILE.handle)}`)
      .then((r) => r.json())
      .then((data: GitHubResponse) => {
        if (active) setGithub(data);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingGh(false);
      });

    fetch(
      `/api/leetcode-calendar?username=${encodeURIComponent(PROFILE.leetcodeUsername)}`,
    )
      .then((r) => r.json())
      .then((data: LeetCodeResponse) => {
        if (active) setLeetcode(data);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingLc(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="activity"
      className="border-b border-stone-800/25 px-6 py-16 dark:border-stone-700/60 md:py-20"
    >
      <div className="mx-auto max-w-5xl space-y-10">
        <div className="flex items-baseline justify-between gap-4 border-b border-stone-800/20 pb-3 dark:border-stone-700/60">
          <h2 className="text-3xl font-semibold italic tracking-tight text-stone-900 dark:text-stone-100">
            <AnnotatedText
              variant="underline"
              color="text-[#9f2d2d]"
              delay={0.2}
            >
              Coding Activity
            </AnnotatedText>
          </h2>
          <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
            last 12 months
          </span>
        </div>

        <div className="space-y-6">
          {/* GitHub Calendar Card */}
          <div className="border border-stone-800/80 bg-[#f8f4ec]/70 p-5 dark:border-stone-600 dark:bg-stone-900/50">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3 border-b border-dashed border-stone-300 pb-3 dark:border-stone-700">
              <div className="flex items-baseline gap-3">
                <h3 className="text-lg font-semibold italic text-stone-900 dark:text-stone-100">
                  GitHub Contributions
                </h3>
                <span className="font-mono text-xs text-stone-600 dark:text-stone-400">
                  {loadingGh
                    ? "loading..."
                    : github.error
                      ? "offline"
                      : `${github.total} contributions`}
                </span>
              </div>

              <Link001
                href={PROFILE.github}
                className="font-mono text-xs text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-stone-100"
              >
                @{PROFILE.handle}
              </Link001>
            </div>

            <HeatmapGrid
              days={github.contributions}
              palette={GITHUB_LEVEL_CLASSES}
              unitLabel="contributions"
              loading={loadingGh}
            />
          </div>

          {/* LeetCode Calendar Card */}
          <div className="border border-stone-800/80 bg-[#f8f4ec]/70 p-5 dark:border-stone-600 dark:bg-stone-900/50">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3 border-b border-dashed border-stone-300 pb-3 dark:border-stone-700">
              <div className="flex flex-wrap items-baseline gap-3">
                <h3 className="text-lg font-semibold italic text-stone-900 dark:text-stone-100">
                  LeetCode Submissions
                </h3>
                <span className="font-mono text-xs text-stone-600 dark:text-stone-400">
                  {loadingLc
                    ? "loading..."
                    : leetcode.error
                      ? "offline"
                      : `${leetcode.total} submissions · ${leetcode.totalActiveDays} active days · ${leetcode.streak}d streak`}
                </span>
              </div>

              <Link001
                href={PROFILE.leetcode}
                className="font-mono text-xs text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-stone-100"
              >
                @{PROFILE.leetcodeUsername}
              </Link001>
            </div>

            <HeatmapGrid
              days={leetcode.contributions}
              palette={LEETCODE_LEVEL_CLASSES}
              unitLabel="submissions"
              loading={loadingLc}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
