export const styles = {
  back: "focus-ring mb-6 inline-flex items-center gap-2 rounded text-sm text-muted hover:text-brand-700",
  intro: "mb-8",
  title: "text-2xl font-semibold tracking-tight text-ink sm:text-3xl",
  description: "mt-2 text-sm leading-7 text-muted",
  grid: "grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]",
  panel: "overflow-hidden rounded-2xl border border-border bg-surface",
  heading:
    "border-b border-border-subtle px-6 py-5 text-base font-semibold text-ink",
  row: "flex items-center justify-between gap-4 px-6 py-5 text-sm text-ink-soft",
  link: "focus-ring flex items-center justify-between gap-4 border-b border-border-subtle px-6 py-5 text-sm text-ink-soft transition-colors last:border-0 hover:bg-brand-50 hover:text-brand-700",
  inline: "flex items-center gap-3",
  subtle: "text-xs text-subtle",
  copy: "p-6 text-sm leading-7 text-muted",
  badge:
    "inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700",
  policyNav: "mb-8 flex flex-wrap gap-2",
  policyLink:
    "focus-ring rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted transition-colors hover:border-brand-300 hover:text-brand-700",
  activePolicy: "border-brand-300 bg-brand-50 text-brand-700",
  policyBody:
    "max-w-3xl rounded-2xl border border-border bg-surface p-6 sm:p-10",
  policyTitle: "mt-5 text-xl font-semibold text-ink",
  policyText: "mt-3 text-sm leading-8 text-muted",
} as const;
