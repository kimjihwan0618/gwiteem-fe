export const s = {
  stack: "space-y-3",
  row: "grid grid-cols-[minmax(0,1fr)_auto] gap-2",
  choices: "grid grid-cols-2 gap-2",
  label: "mb-2 block text-sm font-semibold text-ink-soft",
  error: "mt-2 text-sm font-medium text-danger-700",
  timer: "text-sm font-semibold tabular-nums text-danger-700",
  header: "flex items-baseline justify-between gap-2",
  success: "text-sm font-semibold text-success-700",
  hint: "text-xs text-muted",
  input: "h-12",
  action: "h-12 min-w-24 px-3",
} as const;
