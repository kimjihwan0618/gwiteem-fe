import { cva } from "class-variance-authority";
export const chip = cva(
  "focus-ring inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all duration-200",
  {
    variants: {
      active: {
        true: "border-brand-300 bg-brand-50 text-brand-700 shadow-sm",
        false: "border-border bg-surface text-muted hover:border-brand-300",
      },
    },
    defaultVariants: { active: false },
  },
);
export const option = cva(
  "focus-ring flex min-h-14 w-full items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all duration-200",
  {
    variants: {
      selected: {
        true: "border-brand-500 bg-brand-50 text-brand-800 ring-1 ring-brand-300",
        false: "border-border bg-surface hover:bg-surface-muted",
      },
    },
    defaultVariants: { selected: false },
  },
);
export const styles = {
  myIcon:
    "mb-4 grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-700",
  myMenu: "grid gap-4 md:grid-cols-3",
  myItem:
    "focus-ring grid content-start gap-1 rounded-2xl border border-border bg-surface p-6 text-ink transition hover:border-brand-300 hover:bg-brand-50",
  stack: "space-y-5",
  grid: "grid gap-5 sm:grid-cols-2",
  card: "flex min-w-0 flex-col gap-4 rounded-2xl border border-border bg-surface p-5 shadow-card",
  cardLink: "focus-ring flex flex-1 flex-col gap-4 rounded-xl",
  title: "text-lg font-semibold leading-relaxed break-words text-ink",
  muted: "text-sm leading-6 text-muted",
  small: "text-xs text-muted",
  row: "flex flex-wrap items-center gap-3",
  between: "flex flex-wrap items-center justify-between gap-3",
  actions: "flex flex-wrap gap-2",
  tabs: "mb-6 flex flex-wrap gap-2",
  tools: "mb-5 flex flex-wrap items-center gap-3",
  search: "min-w-0 flex-1",
  select:
    "focus-ring rounded-xl border border-border bg-surface px-3 py-2 text-sm",
  state:
    "rounded-2xl border border-border bg-surface p-8 text-center text-muted",
  skeleton: "h-56 animate-pulse rounded-2xl bg-surface-subtle",
  more: "mt-6 flex justify-center",
  link: "focus-ring inline-flex items-center gap-2 rounded text-sm font-semibold text-brand-700",
  back: "focus-ring mb-6 inline-flex items-center gap-2 rounded text-sm text-muted",
  detail: "mx-auto w-full max-w-3xl px-5 py-10",
  heading: "text-2xl font-semibold leading-relaxed tracking-tight sm:text-3xl",
  field: "grid gap-2",
  label: "text-sm font-semibold text-ink",
  textarea:
    "focus-ring min-h-24 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm",
  form: "grid gap-6",
  editor: "grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_20rem]",
  preview: "space-y-4 lg:sticky lg:top-24",
  question: "space-y-4 rounded-2xl border border-border bg-surface p-5",
  optionRow: "flex items-center gap-2",
  input: "min-w-0 flex-1",
  error: "text-sm text-danger-700",
  progress: "survey-progress h-2 w-full",
  notice:
    "rounded-xl border border-brand-200 bg-brand-50 p-4 text-sm leading-6 text-brand-800",
  result: "space-y-3 rounded-xl bg-surface-muted p-4",
  resultRow: "flex items-center justify-between gap-3 text-sm",
  resultBar: "survey-progress h-2 w-full",
  badge: "rounded-md bg-surface-muted px-2 py-1 text-xs text-muted",
  compare: "grid gap-3 rounded-xl border border-brand-200 bg-brand-50 p-4",
  previewList: "list-inside list-decimal space-y-3 text-sm text-ink-soft",
  icon: "shrink-0",
  section: "mt-8 space-y-5",
} as const;
