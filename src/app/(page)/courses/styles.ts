import { cva } from "class-variance-authority";
export const courseChip = cva(
  "focus-ring inline-flex min-h-9 items-center rounded-full border px-4 text-sm transition duration-200",
  {
    variants: {
      active: {
        true: "border-brand-200 bg-brand-50 font-medium text-brand-700",
        false: "border-border bg-surface text-muted",
      },
    },
  },
);
export const styles = {
  courseCardLink: "focus-ring flex h-full flex-col rounded-2xl",
  courseCardBody: "flex flex-1 flex-col p-5",
  courseCardTitle:
    "mt-1 line-clamp-2 min-h-14 text-lg font-semibold leading-7 tracking-tight text-ink",
  courseCardRoute: "mt-2 mb-5 line-clamp-2 h-12 text-sm leading-6 text-muted",
  courseCardMeta:
    "mt-auto flex flex-wrap items-center gap-2 border-t border-border-subtle pt-4 text-xs text-muted",
  cover:
    "relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-brand-50",
  coverImage: "object-cover",
  coverFallback:
    "flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-brand-50 to-surface-muted text-sm text-brand-600",
  pagination: "flex min-h-20 items-center justify-center text-sm text-muted",
  transitLine: "inline-block w-6 border-t-4 border-brand-600",
  walkLine: "inline-block w-6 border-t-4 border-dashed border-success-700",
  walkSummary: "mr-3 inline-block",
  routeResults:
    "max-h-[560px] space-y-5 overflow-y-auto overscroll-y-contain p-1",
  routeSummary: "flex items-center justify-between gap-3 text-lg text-ink",
  routeMeta: "mt-2 block text-xs leading-6 text-muted",
  routeTimeline: "space-y-5 border-l border-border pl-3",
  routeStep: "flex items-start gap-3 text-sm text-ink",
  routeStops: "focus-ring cursor-pointer rounded py-2",
  directions:
    "space-y-2 rounded-xl border border-border-subtle bg-surface-muted p-4",
  mySection: "mb-10 space-y-5 border-b border-border pb-10",
  myCard:
    "focus-ring block h-full rounded-2xl p-5 transition-colors hover:bg-brand-50",
  stack: "space-y-5",
  split: "grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]",
  sticky: "space-y-3 lg:sticky lg:top-24",
  mapCanvas: "h-80 w-full rounded-2xl bg-surface-muted sm:h-[480px]",
  mapFallback:
    "flex min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-surface-muted p-6 text-center text-sm text-muted",
  loading: "animate-pulse rounded-2xl bg-surface-muted p-8 text-sm text-muted",
  state:
    "rounded-2xl border border-dashed border-border p-8 text-center text-sm leading-7 text-muted",
  actions: "flex flex-wrap items-center gap-2",
  fieldGrid: "grid gap-4 sm:grid-cols-2",
  text: "whitespace-pre-wrap break-words text-sm leading-7 text-ink",
  small: "text-xs leading-6 text-muted",
  error: "text-sm text-danger",
  list: "space-y-3",
  searchResults:
    "focus-ring max-h-80 space-y-3 overflow-y-auto overscroll-y-contain rounded-xl p-1 [scrollbar-gutter:stable] sm:max-h-96",
  routeLabel:
    "pointer-events-none rounded-full border border-brand-200 bg-surface px-2 py-1 text-xs font-semibold text-brand-700 shadow-sm",
  stop: "space-y-3 rounded-xl border border-border bg-surface p-4",
  stopHeading: "flex items-center justify-between gap-2",
  comment: "space-y-3 border-t border-border-subtle py-5",
  replies: "ml-4 border-l border-border pl-4 sm:ml-8",
  grow: "min-w-0 flex-1",
  link: "focus-ring rounded text-sm font-medium text-brand-700 underline-offset-4 hover:underline",
  preview:
    "rounded-xl border border-brand-200 bg-brand-50 p-4 text-sm text-brand-700",
  intro: "mb-7 flex flex-wrap items-end justify-between gap-5",
  eyebrow: "mb-2 text-xs font-medium tracking-wide text-muted",
  title: "text-2xl font-semibold tracking-tight text-ink sm:text-3xl",
  description: "mt-2 text-sm leading-7 text-muted sm:text-base",
  notice:
    "mb-7 flex items-start gap-3 rounded-xl border border-brand-100 bg-brand-50/60 px-4 py-3 text-sm leading-6 text-muted",
  noticeIcon: "mt-0.5 shrink-0 text-brand-600",
  toolbar: "mb-6 flex flex-wrap items-center justify-between gap-4",
  filters: "flex flex-wrap gap-2",
  search:
    "mb-5 flex min-h-12 max-w-2xl items-center gap-3 rounded-xl border border-border bg-surface px-4 text-sm text-subtle",
  grid: "grid gap-6 md:grid-cols-2 lg:grid-cols-3",
  card: "group min-w-0 overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition duration-200 hover:-translate-y-1 hover:border-brand-300 hover:shadow-md",
  cardLink: "focus-ring block h-full rounded-2xl",
  map: "relative overflow-hidden border-b border-border bg-surface-muted",
  mapSvg: "h-auto w-full",
  mapCaption:
    "absolute top-3 left-3 rounded-lg bg-surface/95 px-2.5 py-1 text-xs text-muted",
  cardBody: "p-5",
  cardTitle:
    "text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-brand-700",
  meta: "mt-2 flex flex-wrap items-center gap-2 text-xs text-muted",
  cardBottom:
    "mt-5 flex items-center justify-between border-t border-border-subtle pt-4 text-xs text-muted",
  inline: "inline-flex items-center gap-1.5",
  arrow: "text-brand-600",
  more: "mt-10 rounded-2xl border border-dashed border-border-strong p-7 text-center text-sm leading-7 text-muted",
  back: "focus-ring mb-6 inline-flex items-center gap-2 rounded text-sm text-muted hover:text-brand-700",
  detail: "grid items-start gap-6 lg:grid-cols-[1.2fr_1fr]",
  panel: "overflow-hidden rounded-2xl border border-border bg-surface",
  panelBody: "p-5 sm:p-7",
  commentAuthor: "flex min-w-0 items-center gap-2 break-words",
  commentCount: "ml-1 text-xs font-normal tabular-nums text-muted",
  sectionTitle: "mb-4 text-lg font-semibold text-ink",
  timeline: "space-y-6",
  place: "flex gap-4",
  placeCardRow: "flex items-center justify-between gap-3",
  placeSelect: "focus-ring min-w-0 flex-1 rounded text-left",
  placeDetails: "min-w-0 flex-1 break-words",
  placeExternalLink: "flex shrink-0 items-center gap-1",
  number:
    "grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-semibold text-brand-700",
  placeTitle: "font-medium text-ink",
  tip: "mt-1 text-sm leading-6 text-muted",
  footerNote: "mt-6 text-xs text-muted",
  form: "space-y-6 rounded-2xl border border-border bg-surface p-5 sm:p-7",
  label: "mb-2 block text-sm font-medium text-ink",
  input:
    "w-full rounded-xl border border-border bg-surface-muted px-4 py-3 text-sm text-muted disabled:cursor-not-allowed",
  rows: "mt-4 space-y-3",
  row: "flex items-center gap-3 rounded-xl border border-border px-4 py-3 text-sm text-muted",
  rowText: "flex-1",
  formFooter: "flex justify-end gap-3 border-t border-border pt-5",
  tags: "mt-5 flex flex-wrap gap-2",
} as const;
export const stopButton = cva(
  "focus-ring block w-full rounded-xl border p-4 text-left transition duration-200",
  {
    variants: {
      active: {
        true: "border-brand-400 bg-brand-50 ring-1 ring-brand-200",
        false: "border-border bg-surface hover:border-brand-200",
      },
    },
  },
);
export const mapMarker = cva(
  "focus-ring grid h-14 w-11 cursor-pointer place-items-center rounded-lg bg-transparent drop-shadow-md transition-transform hover:scale-110",
  {
    variants: {
      active: {
        true: "scale-125 text-brand-900",
        false: "text-brand-600",
      },
    },
  },
);
