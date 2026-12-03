export const styles = {
  dialog:
    "fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-4xl max-h-[90dvh] overflow-auto rounded-2xl border border-border bg-surface p-4 text-ink shadow-xl backdrop:bg-ink/60",
  header: "mb-3 flex items-center justify-between gap-4",
  title: "min-w-0 text-lg font-semibold break-words",
  image: "relative h-[65dvh] w-full",
  fit: "object-contain",
  error: "flex h-full items-center justify-center text-sm text-muted",
} as const;
