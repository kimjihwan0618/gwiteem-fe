export const siteFooterStyles = {
  root: "mx-auto mt-auto flex w-full max-w-7xl flex-col justify-between gap-6 border-t border-border px-5 py-9 text-xs text-muted sm:flex-row sm:px-8",
  brand: "text-lg font-semibold tracking-tight text-ink-soft",
  description: "mt-1",
  copyright: "mt-3 text-subtle",
  links: "flex flex-wrap items-start gap-x-5 gap-y-3 sm:pt-2",
  link: "focus-ring rounded transition-colors hover:text-brand-700",
  privacyLink:
    "focus-ring rounded font-semibold text-ink-soft transition-colors hover:text-brand-700",
} as const;
