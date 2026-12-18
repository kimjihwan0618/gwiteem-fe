import motion from "./motion.module.css";
const pin =
  "focus-ring absolute flex items-center gap-2 rounded-2xl bg-white p-2 pr-3 text-sm font-semibold text-brand-900 shadow-[0_10px_26px_rgb(38_67_120/16%)] transition-transform hover:-translate-y-1.5 sm:gap-3 sm:p-3 sm:pr-5 sm:text-base";
const symbol = "grid size-9 shrink-0 place-items-center rounded-xl sm:size-11";
const kicker = "inline-flex items-center gap-2 text-sm font-semibold";
const art =
  "relative grid aspect-[2.25] place-items-center overflow-hidden rounded-xl";
const card =
  "focus-ring rounded-2xl border border-border bg-surface shadow-card transition duration-300 hover:border-brand-200 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-900/5";
export const s = {
  hero:
    "grid items-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-50 via-brand-50 to-[#e3edff] lg:grid-cols-[.9fr_1.1fr] " +
    motion.entry,
  copy: "z-10 px-6 pt-10 text-center sm:px-12 lg:py-16 lg:pr-0 lg:text-left xl:pl-20",
  heroTitle:
    "text-[clamp(2.1rem,4.25vw,3.55rem)] font-bold leading-[1.23] tracking-[-0.055em] text-brand-900",
  accent: "text-brand-600",
  sub: "mt-4 mb-7 text-base font-medium tracking-tight text-muted sm:text-xl",
  bob: motion.bob,
  scene: "relative mx-auto w-full max-w-[580px] lg:mr-6 xl:mr-12 lg:w-[93%]",
  landscape: "w-full",
  cloud: motion.cloud,
  route: motion.route,
  pins: [
    pin + " top-[22%] left-[4%]",
    pin + " top-[39%] right-[3%]",
    pin + " left-[31%] bottom-[9%]",
  ],
  symbols: [
    symbol + " bg-brand-50 text-brand-700",
    symbol + " bg-category-spending text-category-spending-ink",
    symbol + " bg-violet-50 text-violet-600",
  ],
  welcome: "space-y-6 rounded-3xl bg-brand-50 p-5 sm:p-9 " + motion.entry,
  shortcut: card + " flex items-center gap-3 p-4 text-sm font-semibold",
  section: "mt-14 scroll-mt-8 space-y-5 sm:mt-20 sm:space-y-7 " + motion.reveal,
  top: "flex flex-wrap items-end justify-between gap-x-4 gap-y-2",
  title:
    "mt-2 text-[1.45rem] leading-tight font-semibold tracking-[-0.04em] break-keep [overflow-wrap:anywhere] text-ink sm:text-3xl",
  more: "focus-ring inline-flex items-center gap-1.5 rounded text-sm font-semibold text-brand-700 transition hover:text-brand-900 hover:underline",
  kicker: kicker + " text-brand-700",
  green: kicker + " text-category-spending-ink",
  purple: kicker + " text-violet-600",
  columns: "grid items-start gap-5 lg:grid-cols-[1.2fr_1fr] lg:gap-8",
  poll: "min-w-0 space-y-5 rounded-3xl border border-border bg-surface p-5 shadow-card sm:p-8",
  list: "min-w-0 space-y-2 px-1 py-4 sm:px-5",
  loading:
    "grid min-h-48 place-items-center rounded-2xl bg-surface-muted text-sm text-muted",
  caption: "text-sm font-medium text-muted",
  tag: "rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700",
  item: "focus-ring flex w-full items-center gap-3 rounded-xl border border-transparent p-4 text-left text-base font-medium text-ink-soft transition hover:bg-brand-50 aria-pressed:border-brand-200 aria-pressed:bg-surface aria-pressed:text-brand-700",
  grow: "min-w-0 flex-1 line-clamp-2 break-words",
  number: "font-semibold tabular-nums text-brand-500",
  inline: "flex flex-wrap items-center justify-between gap-2",
  enter: motion.entry,
  question:
    "mb-5 text-xl leading-snug font-semibold tracking-tight break-words text-ink sm:text-2xl",
  stack: "grid gap-2.5",
  option:
    "focus-ring relative flex min-h-12 items-center justify-between gap-2 overflow-hidden rounded-xl border border-border px-4 py-3 text-left text-[15px] text-ink-soft transition enabled:hover:border-brand-300 enabled:hover:bg-brand-50 disabled:cursor-default! aria-pressed:border-brand-500 aria-pressed:bg-brand-50 aria-pressed:font-semibold aria-pressed:text-brand-800",
  bar: "absolute inset-y-0 left-0 bg-brand-100 " + motion.bar,
  optLabel:
    "relative flex min-w-0 items-center gap-2 break-all [&>svg]:shrink-0",
  percent: "relative text-sm tabular-nums text-brand-700",
  error: "text-sm text-danger-700",
  filters: "flex flex-wrap gap-2",
  chip: "focus-ring inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-2 text-sm font-medium text-muted transition hover:border-brand-300 aria-pressed:border-brand-600 aria-pressed:bg-brand-600 aria-pressed:text-white sm:px-4",
  grid: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 " + motion.entry,
  course: card + " min-w-0 p-3 " + motion.course,
  art: [
    art + " bg-[#ddf0e5] text-[#579884]",
    art + " bg-[#f9ecd9] text-[#bd8360]",
    art + " bg-[#e0ebfc] text-brand-600",
  ],
  map: "absolute inset-0 w-full",
  mapLabel:
    "relative inline-flex max-w-[85%] items-center gap-1.5 truncate rounded-full bg-surface px-4 py-2 text-sm font-semibold shadow-md",
  details: "px-2 pt-4 pb-2",
  courseTitle:
    "mt-2 line-clamp-2 text-lg font-semibold tracking-tight break-words text-ink sm:text-xl",
  truncate: "mt-1.5 truncate text-sm text-muted",
  alerts:
    "my-14 grid items-center gap-8 rounded-3xl bg-violet-50 p-6 sm:my-20 sm:p-12 lg:grid-cols-[1.2fr_1fr] [&_a]:mt-6 " +
    motion.reveal,
  note: "mt-3 text-sm leading-relaxed text-muted [&:not(:last-child)]:mb-5",
  notification:
    "rounded-2xl border border-white bg-white p-5 shadow-[0_16px_48px_rgb(80_54_120/10%)] sm:p-8 [&>div]:mb-5 " +
    motion.entry,
} as const;
