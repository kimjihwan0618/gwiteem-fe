export const placeActionStyles = {
  wrapper: "group/place-action relative inline-flex",
  control:
    "focus-ring inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-brand-700 transition-colors hover:bg-brand-100",
  tooltip:
    "pointer-events-none absolute right-0 bottom-full z-10 mb-1 hidden whitespace-nowrap rounded-md bg-ink px-2 py-1 text-xs text-surface group-hover/place-action:block group-focus-within/place-action:block",
} as const;
