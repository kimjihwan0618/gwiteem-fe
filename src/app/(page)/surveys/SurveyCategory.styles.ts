import { cva } from "class-variance-authority";

const colors = {
  daily:
    "text-category-daily-ink [--category-fill:var(--color-category-daily)]",
  relationship:
    "text-category-relationship-ink [--category-fill:var(--color-category-relationship)]",
  work: "text-category-work-ink [--category-fill:var(--color-category-work)]",
  spending:
    "text-category-spending-ink [--category-fill:var(--color-category-spending)]",
  taste:
    "text-category-taste-ink [--category-fill:var(--color-category-taste)]",
  travel:
    "text-category-travel-ink [--category-fill:var(--color-category-travel)]",
};

export const categoryStyles = {
  choice: cva(
    "focus-ring relative flex min-w-0 items-center gap-2 rounded-2xl border-2 p-3 text-left transition-colors duration-200 sm:gap-3 sm:p-4",
    {
      variants: {
        category: colors,
        selected: {
          true: "border-current bg-[var(--category-fill)]",
          false: "border-border bg-surface hover:bg-[var(--category-fill)]",
        },
      },
    },
  ),
  icon: cva(
    "flex h-12 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--category-fill)] sm:h-14 sm:w-12",
    { variants: { category: colors } },
  ),
  text: "flex min-w-0 flex-col gap-1",
  title: "text-xs font-semibold text-ink sm:text-sm",
  caption: "text-[11px] text-muted sm:text-xs",
  check: "absolute top-2 right-2",
  badge: cva(
    "inline-flex flex-wrap items-center gap-2 rounded-full bg-[var(--category-fill)] px-3 py-2 text-xs font-semibold transition-colors duration-200",
    { variants: { category: colors } },
  ),
  context: "font-normal",
  progress: cva(
    "h-2 w-full overflow-hidden rounded-full text-brand-500 [&::-moz-progress-bar]:bg-current [&::-webkit-progress-bar]:bg-border [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-current",
    { variants: { category: colors } },
  ),
};
