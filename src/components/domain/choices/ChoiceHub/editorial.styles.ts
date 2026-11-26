export const editorialStyles = {
  calendarToggle:
    "focus-ring flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-border-strong px-3 font-editorial text-sm font-semibold lg:hidden",
  calendarBody: "hidden lg:block",
  calendarBodyOpen: "animate-state-in mt-5 block lg:mt-0",
  hero: "mb-10 grid items-stretch gap-5 lg:grid-cols-[minmax(0,1fr)_19rem]",
  calendar:
    "border-t border-border px-3 py-7 sm:px-6 lg:border-t-0 lg:border-l lg:py-6",
  calendarHeading:
    "mb-5 flex items-center justify-between gap-3 font-editorial text-xl font-semibold",
  monthButton:
    "grid size-9 place-items-center rounded-xl text-muted disabled:cursor-not-allowed disabled:opacity-35",
  calendarGrid: "mx-auto grid max-w-sm grid-cols-7 gap-y-1 text-center",
  weekday: "py-2 text-xs font-semibold text-muted",
  day: "focus-ring mx-auto grid size-8 place-items-center rounded-full text-sm tabular-nums transition-colors disabled:cursor-not-allowed disabled:text-faint",
  today: "bg-brand-700 text-white disabled:text-white",
  calendarNote: "mt-5 text-center text-xs leading-relaxed text-muted",
  categories: "mb-6 flex flex-wrap items-center gap-2",
  category:
    "focus-ring relative rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-brand-200 hover:text-brand-700",
  categoryActive: "border-brand-300 bg-brand-50 text-brand-700",
  categoryCreate: "ml-auto",
  listHeader: "flex flex-wrap items-end justify-between gap-4 pt-1 pb-3",
  listHeading: "text-xl font-semibold tracking-tight",
  listNumber: "font-sans text-xs font-normal text-muted",
  titleLink:
    "focus-ring block min-w-0 text-left font-editorial text-xl leading-relaxed font-semibold break-words transition-colors hover:text-brand-700 sm:text-2xl",
  row: "grid gap-3 border-b border-border py-5 sm:grid-cols-[6rem_minmax(0,1fr)_auto] sm:items-center sm:gap-5",
  rowCategory: "text-xs font-semibold text-brand-700",
  rowActions: "flex flex-wrap items-center gap-2 text-xs text-muted",
  rowOpen:
    "focus-ring inline-flex items-center gap-2 py-2 text-xs font-semibold text-ink transition-colors hover:text-brand-700",
  introTitle: "font-editorial text-xl font-semibold",
} as const;
