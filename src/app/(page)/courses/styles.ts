import { cva } from "class-variance-authority";
export const courseChip = cva(
  "inline-flex min-h-9 items-center rounded-full border px-4 text-sm",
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
  sectionTitle: "mb-4 text-lg font-semibold text-ink",
  timeline: "space-y-6",
  place: "flex gap-4",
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
