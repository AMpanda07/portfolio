export function ProjectMeta({ index, total, category, status }) {
  const num = String(index + 1).padStart(2, "0");
  const count = String(total).padStart(2, "0");

  return (
    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-stone-600 dark:text-stone-400">
      <span className="font-semibold text-[#8c2d2d] dark:text-rose-400">
        {num}/{count}
      </span>
      <span aria-hidden="true" className="text-stone-400 dark:text-stone-600">
        ·
      </span>
      <span>{category}</span>
      {status && (
        <span className="inline-flex items-center gap-1.5 rounded-sm border border-stone-800/25 bg-[#f4efe6]/80 px-2 py-0.5 text-[10px] tracking-normal text-stone-700 normal-case dark:border-stone-600/70 dark:bg-stone-900/70 dark:text-stone-300">
          {status.startsWith("Live") && (
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#8c2d2d] dark:bg-rose-400"
            />
          )}
          {status}
        </span>
      )}
    </div>
  );
}

export function TechTags({ stack }) {
  return (
    <ul aria-label="Technology stack" className="flex flex-wrap gap-1.5">
      {stack.map((tech) => (
        <li
          key={tech}
          className="smooth-pill bg-[#f4efe6]/80 px-2.5 py-0.5 font-mono text-[11px] text-stone-800 dark:bg-stone-950/60 dark:text-stone-200"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}
