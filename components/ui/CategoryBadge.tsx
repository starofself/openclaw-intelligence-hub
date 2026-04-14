import type { CategoryTone } from "@/lib/types";

// Semantic tone → Tailwind utility classes.
// Same size/padding across all tones; only color changes.
const TONE_STYLES: Record<CategoryTone, string> = {
  ai: "bg-indigo-50 text-indigo-700 ring-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-300 dark:ring-indigo-500/30",
  market:
    "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/30",
  ops: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/30",
  bot: "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-500/30",
  artifact:
    "bg-slate-50 text-slate-700 ring-slate-200 dark:bg-slate-500/10 dark:text-slate-300 dark:ring-slate-500/30",
  design:
    "bg-violet-50 text-violet-700 ring-violet-200 dark:bg-violet-500/10 dark:text-violet-300 dark:ring-violet-500/30",
  default:
    "bg-zinc-100 text-zinc-700 ring-zinc-200 dark:bg-zinc-500/10 dark:text-zinc-300 dark:ring-zinc-500/30",
};

const CATEGORY_LABEL: Record<string, string> = {
  ai: "AI",
  market: "Market",
  ops: "Ops",
  bot: "Bot",
  artifact: "Artifact",
  design: "Design",
};

function resolveTone(category: string): CategoryTone {
  const key = category.toLowerCase();
  if (key in TONE_STYLES) return key as CategoryTone;
  return "default";
}

export function CategoryBadge({
  category,
  label,
}: {
  category: string;
  label?: string;
}) {
  const tone = resolveTone(category);
  const resolvedLabel = label ?? CATEGORY_LABEL[tone] ?? category;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${TONE_STYLES[tone]}`}
    >
      {resolvedLabel}
    </span>
  );
}
