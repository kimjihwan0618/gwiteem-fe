import { cva } from "class-variance-authority";
export const navLinkVariants = cva(
  "focus-ring flex min-h-14 items-center justify-center gap-2 rounded-t-lg text-sm font-medium transition-colors hover:bg-brand-50 hover:text-brand-700",
  { variants: { active: { true: "text-brand-700", false: "text-muted" } } },
);
export const appHeaderStyles = {
  header: "border-b border-border bg-surface",
  container:
    "mx-auto flex max-w-7xl flex-wrap items-center gap-x-12 px-5 pt-4 sm:px-8 sm:pt-0",
  logo: "focus-ring shrink-0 rounded-lg sm:py-5",
  nav: "relative order-last mt-3 grid w-full grid-cols-3 sm:order-none sm:mt-0 sm:w-72 sm:self-stretch",
  navIcon: "sm:hidden",
  indicator:
    "pointer-events-none absolute bottom-0 left-0 h-0.5 w-1/3 rounded-full bg-brand-600 transition-transform duration-300",
  navPlaceholder: "h-14 w-72",
  actions: "ml-auto flex min-h-10 items-center gap-2",
  loginLink:
    "focus-ring inline-flex min-h-10 items-center rounded-lg border border-border px-4 text-sm font-medium text-ink-soft transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700",
} as const;
