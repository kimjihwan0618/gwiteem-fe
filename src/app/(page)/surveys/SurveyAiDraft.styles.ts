export const aiStyles = {
  root: "overflow-hidden rounded-3xl border border-brand-200 bg-linear-to-br from-brand-50 via-surface to-violet-50 p-5 shadow-lg shadow-brand-900/5 sm:p-7",
  header: "flex items-center gap-3",
  icon: "flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-700 text-white shadow-md shadow-brand-700/20",
  eyebrow: "mb-1 text-[10px] font-bold tracking-widest text-brand-600",
  heading: "text-lg font-semibold tracking-tight text-brand-900 sm:text-xl",
  badge:
    "ml-auto hidden rounded-full border border-brand-200 bg-surface/80 px-3 py-1 text-xs font-semibold text-brand-700 sm:block",
  examples: "flex flex-wrap gap-2",
  example:
    "focus-ring flex items-center gap-1.5 rounded-full border border-brand-200 bg-surface/80 px-3 py-2 text-xs font-medium text-brand-700 transition-colors hover:border-brand-500 hover:bg-brand-100 disabled:opacity-50",
  countField: "flex items-center justify-between gap-3",
  generate: "w-full shadow-sm",
  panel: "animate-fade-up mt-5 space-y-4",
  fields: "min-w-0 space-y-4",
  field: "flex flex-col gap-2",
  label: "text-sm font-semibold text-ink",
  input:
    "focus-ring min-h-36 w-full resize-y rounded-2xl border border-brand-200 bg-surface p-4 text-base leading-relaxed placeholder:text-subtle disabled:opacity-60",
  select:
    "focus-ring w-24 rounded-xl border border-brand-200 bg-surface p-2.5 text-sm",
  hint: "text-sm leading-relaxed text-muted",
  error: "text-sm text-danger-700",
  preview: "animate-fade-up space-y-4 border-t border-border pt-5",
  title: "text-lg font-semibold break-words text-ink",
  question: "space-y-2 rounded-xl bg-canvas p-3 break-words",
  options: "list-inside list-disc space-y-1 text-sm text-muted",
} as const;
