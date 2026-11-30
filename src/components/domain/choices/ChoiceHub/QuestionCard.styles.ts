import { cva } from "class-variance-authority";
export const cardOptionVariants = cva(
  "flex min-h-12 w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm",
  {
    variants: {
      selected: {
        true: "border-brand-300 bg-brand-50 text-brand-700",
        false: "border-transparent bg-surface-muted text-ink-soft",
      },
    },
  },
);
export const cardStyles = {
  root: "relative isolate flex min-w-0 flex-col rounded-2xl border border-border bg-surface p-5 shadow-card transition-[border-color,box-shadow] has-[>button:hover]:border-brand-300 has-[>button:hover]:shadow-md has-[>button:focus-visible]:border-brand-300 sm:p-6",
  open: "focus-ring absolute inset-0 z-10 cursor-pointer rounded-2xl transition-[background-color,box-shadow] hover:bg-brand-50/30 active:bg-brand-100/40 active:shadow-inner",
  top: "flex items-center justify-between gap-2",
  done: "inline-flex items-center gap-1 text-xs text-brand-700",
  heading:
    "mt-4 mb-5 text-left text-lg leading-relaxed font-semibold tracking-tight break-words text-ink",
  options: "mb-5 grid gap-2",
  letter:
    "grid size-6 shrink-0 place-items-center rounded-md bg-border-subtle text-xs font-medium",
  optionText: "min-w-0 flex-1 break-words",
  check: "shrink-0",
  footer:
    "mt-auto flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-muted",
  count: "inline-flex items-center gap-1.5",
  actions:
    "pointer-events-none relative z-20 flex items-center gap-1 [&>button]:pointer-events-auto",
} as const;
