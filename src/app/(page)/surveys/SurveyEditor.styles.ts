import { cva } from "class-variance-authority";
export const wizard = {
  main: "mx-auto w-full max-w-2xl flex-1 px-5 py-9 sm:py-12",
  form: "space-y-5",
  fields: "min-w-0",
  stage: "animate-fade-up min-h-80 space-y-8 py-5 sm:min-h-96 sm:py-8",
  heading:
    "text-2xl leading-relaxed font-semibold tracking-tight text-ink outline-none sm:text-3xl",
  categories: "grid grid-cols-1 gap-3 sm:grid-cols-2",
  category: cva(
    "focus-ring relative rounded-2xl border-2 p-1 text-left transition-all duration-200",
    {
      variants: {
        selected: {
          true: "border-brand-500 shadow-sm",
          false: "border-transparent hover:border-brand-200",
        },
      },
    },
  ),
  check: "absolute top-3 right-3 rounded-full bg-brand-700 p-0.5 text-white",
  description:
    "focus-ring min-h-40 w-full rounded-xl border border-border bg-surface p-4 text-base",
  counter: "text-right text-xs text-muted",
  questionTabs: "flex min-w-0 flex-1 flex-wrap gap-2",
  footer:
    "sticky bottom-0 flex items-center justify-between gap-4 border-t border-border bg-canvas/95 py-5 backdrop-blur-sm",
} as const;
