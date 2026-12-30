"use client";

function KizoraPreview() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-sm border border-stone-800/20 bg-[#f2ece0]/90 p-4 font-mono text-[10px] text-stone-800 transition-colors duration-300 dark:border-stone-700/70 dark:bg-[#191716] dark:text-stone-200 sm:min-h-[260px] sm:p-5"
    >
      {/* Subtle blueprint grid */}
      <div className="pointer-events-none absolute inset-0 opacity-45 [background-image:linear-gradient(to_right,rgba(41,37,36,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(41,37,36,0.08)_1px,transparent_1px)] [background-size:20px_20px] dark:[background-image:linear-gradient(to_right,rgba(245,240,230,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,240,230,0.06)_1px,transparent_1px)]" />

      <div className="relative z-10 flex items-center justify-between border-b border-dashed border-stone-400/70 pb-2 text-[10px] text-stone-500 dark:border-stone-700 dark:text-stone-400">
        <span>architecture sketch · kizora api</span>
        <span className="text-[#8c2d2d] dark:text-rose-400">GET /discovery</span>
      </div>

      {/* Layered data flow diagram */}
      <div className="relative z-10 my-4 grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
        {/* Upstream providers */}
        <div className="space-y-1.5 transition-transform duration-500 ease-out group-hover/card:-translate-y-0.5">
          {["Jikan v4", "TMDB v3", "AniList GQL"].map((provider) => (
            <div
              key={provider}
              className="flex items-center justify-between rounded-sm border border-stone-800/25 bg-[#fbf8f2] px-2.5 py-1.5 shadow-[1px_2px_0px_rgba(28,25,23,0.08)] dark:border-stone-600/70 dark:bg-stone-900"
            >
              <span>{provider}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-stone-400 dark:bg-stone-500" />
            </div>
          ))}
        </div>

        {/* Connector arrows */}
        <div className="hidden flex-col items-center justify-center gap-1 text-stone-500 sm:flex dark:text-stone-500">
          <span className="text-[11px] leading-none">→</span>
          <span className="rounded-sm border border-[#9f2d2d]/45 bg-[#fbf8f2] px-2 py-2 text-center text-[9px] font-semibold leading-tight text-[#8c2d2d] shadow-[2px_3px_0px_rgba(159,45,45,0.12)] transition-transform duration-500 ease-out group-hover/card:scale-[1.03] dark:border-rose-400/45 dark:bg-stone-950 dark:text-rose-300">
            Express 5
            <br />
            node-cache
          </span>
          <span className="text-[11px] leading-none">→</span>
        </div>

        {/* Client views */}
        <div className="grid grid-cols-2 gap-1.5 transition-transform duration-500 ease-out group-hover/card:translate-y-0.5">
          {["Discovery", "Schedule", "Reviews", "Watchlist"].map((view, idx) => (
            <div
              key={view}
              className={`rounded-sm border px-2 py-2.5 shadow-[1px_2px_0px_rgba(28,25,23,0.06)] ${
                idx === 0
                  ? "border-stone-900/60 bg-stone-900 text-[#f4efe6] dark:border-stone-200/70 dark:bg-stone-100 dark:text-stone-900"
                  : "border-stone-800/25 bg-[#fbf8f2] dark:border-stone-600/70 dark:bg-stone-900"
              }`}
            >
              <div className="text-[9px] opacity-65">0{idx + 1}</div>
              <div className="mt-1 font-semibold">{view}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-dashed border-stone-400/70 pt-2 text-[9px] text-stone-500 dark:border-stone-700 dark:text-stone-400">
        <span>JWT auth · MongoDB persistence</span>
        <span>abstract schema</span>
      </div>
    </div>
  );
}

function ForesTypePreview() {
  const keys = ["W", "o", "r", "d", " ", "T", "r", "a", "i", "l"];
  const modes = ["Word Trail", "Forest Rush", "Deep Cavern", "Thorns"];

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full min-h-[195px] flex-col justify-between overflow-hidden rounded-sm border border-stone-800/20 bg-[#f2ece0]/90 p-4 font-mono text-[10px] text-stone-800 dark:border-stone-700/70 dark:bg-[#191716] dark:text-stone-200"
    >
      <div className="flex items-center justify-between border-b border-dashed border-stone-400/70 pb-2 text-[9px] text-stone-500 dark:border-stone-700 dark:text-stone-400">
        <span>engine sketch · useref loop</span>
        <span>localStorage + Atlas</span>
      </div>

      {/* Typing strip */}
      <div className="my-3 space-y-3">
        <div className="rounded-sm border border-stone-800/25 bg-[#fbf8f2] px-3 py-3 shadow-[2px_3px_0px_rgba(28,25,23,0.07)] transition-transform duration-500 ease-out group-hover/card:-translate-y-0.5 dark:border-stone-600/70 dark:bg-stone-900">
          <div className="flex flex-wrap items-center gap-0.5 text-sm tracking-wide">
            {keys.map((ch, idx) => (
              <span
                key={`${ch}-${idx}`}
                className={
                  idx < 6
                    ? "text-stone-900 dark:text-stone-100"
                    : idx === 6
                      ? "border-l-2 border-[#9f2d2d] pl-0.5 text-stone-500 dark:border-rose-400 dark:text-stone-400"
                      : "text-stone-400 dark:text-stone-600"
                }
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </div>
          <div className="mt-2.5 flex items-center gap-2 border-t border-dashed border-stone-300 pt-2 text-[9px] text-stone-500 dark:border-stone-700 dark:text-stone-400">
            <span>WPM</span>
            <span>·</span>
            <span>ACC</span>
            <span>·</span>
            <span>CPM</span>
            <span>·</span>
            <span>CONSISTENCY</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 transition-transform duration-500 ease-out group-hover/card:translate-y-0.5">
          {modes.map((mode, idx) => (
            <span
              key={mode}
              className={`rounded-sm border px-2 py-0.5 text-[9px] ${
                idx === 0
                  ? "border-[#9f2d2d]/50 bg-[#9f2d2d]/8 text-[#8c2d2d] dark:border-rose-400/50 dark:bg-rose-400/10 dark:text-rose-300"
                  : "border-stone-700/25 bg-[#fbf8f2] text-stone-600 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-400"
              }`}
            >
              {mode}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-dashed border-stone-400/70 pt-2 text-[9px] text-stone-500 dark:border-stone-700 dark:text-stone-400">
        <span>anti-cheat validation · rate limited</span>
        <span>9 modes</span>
      </div>
    </div>
  );
}

function MethylMoleculesPreview() {
  const tiles = [
    { num: 1, sym: "H", active: false },
    { num: 6, sym: "C", active: true },
    { num: 7, sym: "N", active: false },
    { num: 8, sym: "O", active: false },
    { num: 14, sym: "Si", active: false },
    { num: 26, sym: "Fe", active: false },
    { num: 29, sym: "Cu", active: false },
    { num: 79, sym: "Au", active: false },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full min-h-[195px] flex-col justify-between overflow-hidden rounded-sm border border-stone-800/20 bg-[#f2ece0]/90 p-4 font-mono text-[10px] text-stone-800 dark:border-stone-700/70 dark:bg-[#191716] dark:text-stone-200"
    >
      <div className="flex items-center justify-between border-b border-dashed border-stone-400/70 pb-2 text-[9px] text-stone-500 dark:border-stone-700 dark:text-stone-400">
        <span>grid sketch · elements.js</span>
        <span>morphing dialog</span>
      </div>

      <div className="my-3 grid grid-cols-4 gap-1.5 transition-transform duration-500 ease-out group-hover/card:-translate-y-0.5">
        {tiles.map((el) => (
          <div
            key={el.sym}
            className={`flex aspect-square flex-col justify-between rounded-sm border p-1.5 shadow-[1px_2px_0px_rgba(28,25,23,0.06)] transition-transform duration-300 ${
              el.active
                ? "border-[#9f2d2d]/60 bg-stone-900 text-[#f4efe6] group-hover/card:scale-105 dark:border-rose-400/60 dark:bg-stone-100 dark:text-stone-900"
                : "border-stone-800/25 bg-[#fbf8f2] dark:border-stone-600/70 dark:bg-stone-900"
            }`}
          >
            <span className="text-[8px] opacity-65">{el.num}</span>
            <span className="self-center text-sm font-bold leading-none">
              {el.sym}
            </span>
            <span className="h-[1px] w-full bg-current opacity-15" />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-dashed border-stone-400/70 pt-2 text-[9px] text-stone-500 dark:border-stone-700 dark:text-stone-400">
        <span>category chip filters</span>
        <span>dataset sketch</span>
      </div>
    </div>
  );
}

export function ProjectPreview({ projectId }) {
  if (projectId === "kizora") return <KizoraPreview />;
  if (projectId === "forestype") return <ForesTypePreview />;
  return <MethylMoleculesPreview />;
}
