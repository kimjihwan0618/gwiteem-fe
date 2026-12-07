import { cva } from "class-variance-authority";
export const spinner = cva(
  "relative inline-flex shrink-0 items-center justify-center",
  {
    variants: { size: { sm: "size-5", md: "size-8", lg: "size-14" } },
    defaultVariants: { size: "sm" },
  },
);
export const styles = {
  root: "flex min-h-48 w-full flex-col items-center justify-center gap-4 py-8 text-brand-600",
  compact: "inline-flex items-center justify-center gap-3 text-brand-600",
  label: "text-sm font-medium text-muted",
} as const;
