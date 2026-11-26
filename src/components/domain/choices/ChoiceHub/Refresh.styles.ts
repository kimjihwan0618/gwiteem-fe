export const refreshStyles = {
  contentLayout: "grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_17rem]",
  feed: "min-w-0",
  sidebar: "grid gap-5 lg:pt-14",
  daily: "space-y-3 rounded-2xl border border-border bg-surface p-6",
  dailyTitle:
    "focus-ring rounded text-left text-base leading-7 font-semibold text-ink hover:text-brand-700",

  intro: "mb-8 flex items-center justify-between gap-4",
  eyebrow: "mb-2 text-xs font-medium tracking-wide text-muted",
  settings:
    "focus-ring inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-sm text-muted hover:border-brand-300 hover:text-brand-700",
  aside:
    "flex flex-col items-start rounded-2xl border border-brand-100 bg-brand-50/60 p-7",
  asideIcon:
    "mb-5 grid size-11 place-items-center rounded-xl bg-surface text-brand-600",
  asideTitle: "text-xl leading-relaxed font-semibold tracking-tight text-ink",
  asideText: "mt-3 text-sm leading-7 text-muted",
  asideLink:
    "focus-ring mt-6 inline-flex items-center gap-2 rounded text-sm font-medium text-brand-700 hover:text-brand-800",
  preview: "mt-auto pt-5 text-xs text-subtle",
} as const;
