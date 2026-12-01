import { cva } from "class-variance-authority";

export const reactionVariants = cva(
  "focus-ring relative inline-flex items-center justify-center gap-1.5 rounded-full border text-xs font-semibold shadow-sm transition-[color,background-color,border-color,transform] active:scale-95 disabled:cursor-wait disabled:opacity-70",
  {
    variants: {
      kind: {
        like: "hover:border-danger-200 hover:bg-danger-50 hover:text-danger-700",
        bookmark:
          "hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700",
      },
      active: { false: "border-border bg-surface text-muted", true: "" },
      compact: { false: "min-h-9 px-3 py-1.5", true: "min-h-8 px-2.5 py-1" },
    },
    compoundVariants: [
      {
        kind: "like",
        active: true,
        className: "border-danger-200 bg-danger-50 text-danger-700",
      },
      {
        kind: "bookmark",
        active: true,
        className: "border-brand-200 bg-brand-50 text-brand-700",
      },
    ],
    defaultVariants: { kind: "like", active: false, compact: false },
  },
);
export const reactionIcon = cva("like-heart", {
  variants: {
    active: { true: "fill-current", false: "" },
    celebrating: { true: "like-heart-pop", false: "" },
  },
});
export const styles = {
  iconWrap: "relative grid place-items-center",
  particles: "like-particles",
  loader: "animate-spin",
  count: "tabular-nums",
};
