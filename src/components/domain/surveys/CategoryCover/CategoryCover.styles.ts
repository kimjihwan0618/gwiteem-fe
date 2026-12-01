import { cva } from "class-variance-authority";
export const cover = cva(
  "relative flex items-center justify-between overflow-hidden rounded-xl px-5 py-4",
  {
    variants: {
      category: {
        daily: "bg-category-daily text-category-daily-ink",
        relationship: "bg-category-relationship text-category-relationship-ink",
        work: "bg-category-work text-category-work-ink",
        spending: "bg-category-spending text-category-spending-ink",
        taste: "bg-category-taste text-category-taste-ink",
        travel: "bg-category-travel text-category-travel-ink",
      },
    },
    defaultVariants: { category: "daily" },
  },
);
export const styles = {
  label: "text-sm font-semibold",
  art: "flex items-center gap-3",
  secondary: "opacity-40",
  primary: "rotate-[-8deg]",
} as const;
