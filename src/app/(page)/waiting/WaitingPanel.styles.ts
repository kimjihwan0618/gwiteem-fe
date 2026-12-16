import { inputStyles } from "@/components/ui/Input/styles";
const icon = "grid size-14 shrink-0 place-items-center rounded-xl";
export const s = {
  error: "text-sm font-medium text-danger-700",
  section: "mb-9 min-w-0 space-y-5",
  row: "flex flex-wrap items-center justify-between gap-3",
  actions: "flex flex-wrap items-center gap-2",
  title: "text-lg font-semibold tracking-tight text-ink",
  small: "text-sm leading-6 text-muted",
  caption: "text-xs leading-5 text-muted",
  icons: [
    icon + " bg-brand-50 text-brand-700",
    icon + " bg-category-taste text-category-taste-ink",
    icon + " bg-category-spending text-category-spending-ink",
  ],
  cards: "grid min-w-0 items-stretch gap-4 lg:grid-cols-3",
  stack: "grid min-w-0 gap-4",
  card: "flex min-h-64 min-w-0 flex-col gap-5 p-6 xl:min-h-72 xl:p-8 [&>:last-child]:mt-auto",
  bottom:
    "flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4",
  name: "mb-1 text-xl font-semibold tracking-tight text-ink",
  summary: "mt-2 text-base font-semibold break-words text-ink",
  toggle:
    "focus-ring group inline-flex items-center gap-2 rounded-full text-xs font-medium text-muted aria-checked:text-brand-700",
  track:
    "flex h-6 w-11 items-center rounded-full bg-border-strong p-1 transition-colors group-aria-checked:bg-brand-600",
  dot: "size-4 rounded-full bg-surface shadow-sm transition-transform group-aria-checked:translate-x-5",
  history: "divide-y divide-border",
  entry: "flex items-start gap-4 p-5 sm:p-6",
  body: "min-w-0 flex-1",
  editor: "mx-auto max-w-2xl space-y-6 p-5 sm:p-8",
  source:
    "space-y-2 rounded-xl bg-surface-muted px-4 py-3 text-sm leading-6 text-ink-soft",
  info: "focus-ring flex cursor-pointer flex-wrap items-center gap-x-2 rounded text-sm font-medium text-brand-700",
  infoLink:
    "focus-ring inline-block rounded text-xs text-brand-700 underline underline-offset-4",
  fields: "animate-state-in grid min-w-0 gap-5",
  label: "grid min-w-0 gap-2 text-sm font-medium text-ink-soft",
  pair: "grid min-w-0 grid-cols-2 gap-3",
  select: inputStyles.root + " min-w-0",
  preview:
    "rounded-xl bg-brand-50 p-4 text-sm leading-6 break-words text-brand-800",
  empty:
    "grid justify-items-center gap-4 rounded-2xl border border-border bg-surface px-4 py-12 text-center",
};
