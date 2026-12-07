import { cva } from "class-variance-authority";
export const wizard = {
  methods: "grid grid-cols-1 gap-3 sm:grid-cols-2",
  method: cva(
    "focus-ring flex items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-200",
    {
      variants: {
        selected: {
          true: "border-brand-500 bg-brand-50 shadow-sm",
          false:
            "border-border bg-surface hover:border-brand-300 hover:bg-brand-50/50",
        },
      },
    },
  ),
  methodIcon:
    "flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700",
  methodText: "flex flex-1 flex-col gap-1",
  methodTitle: "text-sm font-semibold text-ink",
  methodCaption: "text-xs text-muted",
  chevron: cva("shrink-0 text-brand-600 transition-transform duration-200", {
    variants: { expanded: { true: "rotate-180", false: "rotate-0" } },
  }),
  main: "mx-auto w-full max-w-2xl flex-1 px-5 py-9 sm:py-12",
  form: "space-y-5",
  fields: "min-w-0",
  stage: "animate-fade-up min-h-80 space-y-8 py-5 sm:min-h-96 sm:py-8",
  heading:
    "text-2xl leading-relaxed font-semibold tracking-tight text-ink outline-none sm:text-3xl",
  categories: "grid grid-cols-2 gap-2 sm:gap-3",
  description:
    "focus-ring min-h-40 w-full rounded-xl border border-border bg-surface p-4 text-base",
  counter: "text-right text-xs text-muted",
  questionTabs: "flex min-w-0 flex-1 flex-wrap gap-2",
  titleFooter:
    "flex items-center justify-between gap-4 border-t border-border py-5",
  footer:
    "sticky bottom-0 flex items-center justify-between gap-4 border-t border-border bg-canvas/95 py-5 backdrop-blur-sm",
} as const;
