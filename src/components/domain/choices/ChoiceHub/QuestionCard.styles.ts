import { cva } from "class-variance-authority";
export const cardOptionVariants = cva(
  "focus-ring flex min-h-12 w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors",
  {
    variants: {
      selected: {
        true: "border-brand-300 bg-brand-50 text-brand-700",
        false:
          "border-transparent bg-surface-muted text-ink-soft hover:border-brand-200 hover:bg-brand-50",
      },
    },
  },
);
export const cardStyles = {
  root: "flex min-w-0 flex-col rounded-2xl border border-border bg-surface p-5 shadow-card transition-colors hover:border-brand-200 sm:p-6",
  top: "flex items-center justify-between gap-2",
  done: "inline-flex items-center gap-1 text-xs text-brand-700",
  heading: "mt-4 mb-5",
  title:
    "focus-ring block w-full rounded text-left text-lg leading-relaxed font-semibold tracking-tight text-ink hover:text-brand-700",
  options: "mb-5 grid gap-2",
  letter:
    "grid size-6 shrink-0 place-items-center rounded-md bg-border-subtle text-xs font-medium",
  optionText: "min-w-0 flex-1 break-words",
  check: "shrink-0",
  footer:
    "mt-auto flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-muted",
  count: "inline-flex items-center gap-1.5",
  actions: "flex items-center gap-1",
} as const;
