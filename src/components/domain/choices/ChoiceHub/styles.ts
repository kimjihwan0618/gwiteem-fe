import { cva } from "class-variance-authority";

export const filterCategoryVariants = cva(
  "focus-ring flex min-h-10 items-center justify-between gap-2 rounded-lg px-3 text-sm font-semibold transition-colors",
  {
    variants: {
      active: {
        true: "bg-brand-50 text-brand-700",
        false: "text-muted hover:bg-surface-muted hover:text-ink-soft",
      },
    },
  },
);

export const optionButtonVariants = cva(
  "focus-ring flex min-h-16 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all",
  {
    variants: {
      tone: {
        a: "",
        b: "",
        c: "",
        d: "",
      },
      selected: {
        true: "border-brand-500 bg-brand-50 ring-2 ring-brand-500 ring-offset-2",
        false:
          "border-border bg-surface-muted hover:border-brand-300 hover:bg-brand-50",
      },
    },
  },
);

export const optionLabelVariants = cva(
  "grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface-subtle text-sm font-medium text-ink-soft",
  {
    variants: {
      tone: {
        a: "",
        b: "",
        c: "",
        d: "",
      },
    },
  },
);

export const resultSegmentVariants = cva(
  "flex items-center justify-center overflow-hidden px-2 transition-[width] duration-500",
  {
    variants: {
      tone: {
        a: "bg-brand-500",
        b: "bg-danger-500",
        c: "bg-success-500",
        d: "bg-violet-600",
      },
    },
  },
);

export const choiceHubStyles = {
  featuredSelected: "border-brand-300 bg-brand-50 text-brand-700",
  featuredOptionsStacked: "sm:grid-cols-1",
  featuredLetter:
    "grid size-7 shrink-0 place-items-center rounded-lg bg-surface-subtle text-sm font-medium text-muted",
  featuredOptionText: "min-w-0 flex-1 break-words",
  pageHeading: "text-2xl font-semibold tracking-tight text-ink sm:text-3xl",
  featuredEmpty:
    "flex min-h-64 flex-col justify-center rounded-2xl border border-border bg-surface p-7",
  featuredOpen: "focus-ring block w-full text-left",
  searchLoading:
    "flex items-center justify-center gap-2 py-6 text-sm font-medium text-muted",
  searchSpinner: "animate-spin",
  loadMore: "flex flex-col items-center gap-3 py-8 text-sm text-muted",
  mineTabCount: "text-xs tabular-nums opacity-75",
  root: "flex min-h-screen flex-col bg-canvas",
  main: "mx-auto w-full max-w-7xl px-5 pt-9 pb-16 sm:px-8 sm:pt-12",
  intro: "mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
  eyebrow: "mb-2 text-sm font-semibold text-muted",
  title: "text-2xl font-semibold tracking-tight text-ink sm:text-3xl",
  subtitle: "mt-2 text-sm text-muted sm:text-base",
  date: "text-sm font-semibold text-subtle",
  stickySentinel: "h-px",
  filterBar: "relative z-20 mb-5 w-full bg-canvas py-2",
  filterBarStuck: "w-full",
  searchField:
    "relative flex min-h-11 w-full min-w-0 items-center rounded-xl border border-border bg-surface transition-colors focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100",
  searchFieldStuck: "shadow-sm",
  searchForm: "flex min-w-0 flex-1 items-center",
  searchSubmitButton:
    "focus-ring mr-2 inline-flex min-h-9 min-w-9 shrink-0 items-center justify-center rounded-lg text-brand-700 transition-colors hover:bg-brand-50",
  searchInput:
    "min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm font-medium text-ink outline-none placeholder:text-subtle [&::-webkit-search-cancel-button]:hidden",
  searchClearButton:
    "focus-ring mr-2 rounded-lg p-1.5 text-subtle hover:bg-surface-muted hover:text-ink",
  filterMenuRoot: "relative h-11 shrink-0 self-stretch",
  filterTrigger:
    "focus-ring inline-flex h-full items-center justify-center gap-2 rounded-r-xl border-l border-border-strong bg-surface px-3 text-sm font-semibold text-ink-soft transition-colors hover:bg-surface-muted",
  filterTriggerOpen: "border-brand-500 bg-brand-50 text-brand-700",
  filterCount:
    "grid h-5 min-w-5 place-items-center rounded-full bg-brand-700 px-1 text-[0.6875rem] font-semibold text-white",
  filterPopover:
    "animate-state-in absolute top-[calc(100%+0.625rem)] right-0 z-40 w-[min(20rem,calc(100vw-2rem))] rounded-xl border border-border bg-surface p-4 shadow-2xl",
  filterSection: "",
  filterSortSection: "mt-4 border-t border-border-subtle pt-4",
  filterSectionTitle: "mb-2 text-xs font-semibold text-subtle",
  filterCategories: "grid grid-cols-2 gap-1 sm:grid-cols-3",
  featured:
    "group min-w-0 rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-7",
  featuredGlow: "hidden",
  featuredContent: "relative",
  badgeRow: "mb-4 flex flex-wrap items-center gap-2",
  featuredTitle:
    "min-w-0 text-xl leading-relaxed font-semibold tracking-tight break-words text-ink sm:text-2xl",
  featuredMeta: "mt-2 flex flex-wrap items-center gap-x-4 gap-y-1",
  featuredEngagement:
    "mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-4",
  featuredOptions: "mt-5 grid gap-2",
  featuredOption:
    "focus-ring flex min-h-12 min-w-0 items-center gap-3 rounded-xl border border-transparent bg-surface-muted p-3 text-left text-sm font-medium text-ink-soft transition-colors hover:border-brand-300 hover:bg-brand-50",
  participantMeta:
    "inline-flex items-center gap-1 text-xs font-semibold text-subtle",
  sectionHeader: "mt-9 mb-4",
  sectionTitle: "text-xl font-semibold tracking-[-0.03em] text-ink sm:text-2xl",
  sortGroup:
    "grid grid-cols-3 rounded-xl border border-border bg-surface-subtle p-1",
  sortButton:
    "focus-ring rounded-lg px-4 py-2.5 text-xs font-semibold text-muted transition-colors",
  sortButtonActive: "bg-surface text-brand-700 shadow-sm",
  filterActions: "mt-4 border-t border-border-subtle pt-4",
  filterApplyButton:
    "focus-ring min-h-11 w-full rounded-xl bg-brand-700 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-800",
  grid: "grid items-stretch gap-5 md:grid-cols-2",
  questionCard:
    "group flex min-w-0 flex-col gap-3 rounded-card border border-border bg-surface p-5 text-left shadow-card transition-colors hover:border-brand-200 sm:p-6",
  cardMeta: "flex items-center justify-between gap-3",
  cardBadges: "flex flex-wrap gap-2",
  tension:
    "rounded-full bg-danger-50 px-2.5 py-1 text-[0.6875rem] font-semibold text-danger-700",
  cardTitle:
    "mt-4 text-lg font-semibold leading-snug tracking-[-0.025em] text-ink",
  questionByline: "mt-1 block text-xs font-medium text-subtle",
  cardOptions: "mt-4 grid grid-cols-2 gap-2",
  cardOption:
    "rounded-xl bg-surface-muted px-3 py-2.5 text-xs leading-relaxed font-semibold break-words text-ink-soft",
  cardOptionKey: "mr-1 font-semibold text-brand-600",
  cardFooter:
    "mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-4 text-xs text-muted",
  cardFooterActions: "flex items-center gap-2",
  voted: "inline-flex items-center gap-1 text-success-700",
  arrow: "text-brand-600 transition-transform group-hover:translate-x-1",
  participantIcon: "mr-1 inline",
  likeButton:
    "focus-ring relative inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-muted shadow-sm transition-[color,background-color,border-color,transform] hover:border-danger-200 hover:bg-danger-50 hover:text-danger-700 active:scale-95 disabled:cursor-wait disabled:opacity-70",
  likeButtonActive: "border-danger-200 bg-danger-50 text-danger-700",
  likeButtonCompact: "min-h-8 px-2.5 py-1",
  likeIconWrap: "relative grid place-items-center",
  moreRow: "mt-6 flex justify-center",
  state:
    "grid min-h-72 place-items-center rounded-card border border-border bg-surface p-8 text-center shadow-card",
  stateTitle: "font-semibold text-ink",
  stateDescription: "mt-2 text-sm text-muted",
  retryButton: "mt-4",
  skeletonFeatured: "h-64 rounded-card",
  skeletonGrid: "mt-5 grid gap-5 md:grid-cols-2",
  skeletonCard: "h-52 rounded-card",
  modalLayer: "fixed inset-0 z-50 grid place-items-center p-3 sm:p-6",
  backdrop: "absolute inset-0 bg-brand-900/35 backdrop-blur-sm",
  modal:
    "animate-state-in relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-card border border-border bg-surface shadow-2xl",
  modalHeader:
    "sticky top-0 z-10 flex items-center justify-between border-b border-border bg-surface/95 px-5 py-4 backdrop-blur sm:px-7",
  modalHeading: "font-semibold text-ink",
  modalHeaderActions: "flex items-center gap-1",
  shareIconButton:
    "focus-ring rounded-lg p-2 text-brand-600 hover:bg-brand-50 hover:text-brand-800",
  closeButton:
    "focus-ring rounded-lg p-2 text-muted hover:bg-surface-muted hover:text-ink",
  modalBody: "p-5 sm:p-7",
  modalSkeletonBadge: "h-6 w-20",
  modalSkeletonTitle: "mt-4 h-16 w-full",
  modalSkeletonOptions: "mt-7 h-32 w-full",
  modalQuestion:
    "mt-3 font-editorial text-2xl leading-relaxed font-semibold tracking-tight break-words text-ink sm:text-3xl",
  modalHint: "mt-2 text-sm text-muted",
  optionGrid: "mt-6 grid gap-3 sm:grid-cols-2",
  optionText: "min-w-0 font-semibold break-words text-ink",
  reasonPanel:
    "animate-fade-up mt-6 rounded-xl border border-border bg-surface-muted p-4 sm:p-5",
  reasonLabel: "mb-2 block text-sm font-semibold text-ink-soft",
  requiredLabel: "text-danger-700",
  select:
    "focus-ring min-h-12 w-full rounded-xl border border-border-strong bg-surface px-4 text-sm font-semibold text-ink",
  submitRow: "mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
  resultHeader:
    "mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",
  resultHeading: "text-lg font-semibold text-ink",
  resultCount:
    "inline-flex items-center gap-1 text-xs font-semibold text-subtle",
  resultBar:
    "mt-4 flex h-12 overflow-hidden rounded-xl bg-surface-subtle text-sm font-semibold text-white",
  resultLabels: "mt-3 grid grid-cols-2 gap-3 text-sm font-semibold",
  reasonResults: "mt-6 space-y-3",
  reasonResult: "grid grid-cols-[minmax(0,1fr)_3rem] items-center gap-3",
  reasonText: "text-sm font-semibold text-ink-soft",
  reasonTrack: "mt-1 h-2 overflow-hidden rounded-full bg-border-subtle",
  reasonFill: "h-full rounded-full bg-brand-500",
  reasonPercent: "text-right text-xs font-semibold text-muted",
  resultActions: "mt-7 grid gap-2",
  loginNote: "mt-3 text-center text-xs leading-relaxed text-subtle",
  loginLink: "mt-4",
  mineRoot: "",
  mineHeader: "mb-5 flex items-center justify-between",
  mineTabs: "mb-5 flex max-w-full flex-wrap gap-1 border-b border-border",
  mineTab:
    "focus-ring flex min-h-12 items-center justify-center gap-1.5 border-b-2 border-transparent px-4 text-sm font-medium text-muted transition-colors hover:text-brand-700",
  mineTabActive: "border-brand-600 text-brand-700 hover:text-brand-700",
  mineList: "grid gap-5 md:grid-cols-2",
  mineSelection: "mt-4 rounded-xl bg-surface-muted px-3 py-2.5",
  mineAnswer: "text-sm font-semibold text-brand-700",
  mineReason: "mt-1 text-xs text-muted",
} as const;
