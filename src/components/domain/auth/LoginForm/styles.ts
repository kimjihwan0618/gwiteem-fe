export const loginFormStyles = {
  root: "w-full max-w-[460px] rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-9",
  intro: "mb-7 text-center",
  title:
    "text-[2rem] font-semibold tracking-[-0.045em] text-ink sm:text-[2.25rem]",
  description: "mt-2 text-sm leading-6 text-muted sm:text-[0.9375rem]",
  socialGrid: "grid grid-cols-2 gap-2",
  divider: "my-6 flex items-center gap-4 text-xs font-medium text-subtle",
  dividerLine: "h-px flex-1 bg-border-subtle",
  form: "space-y-4",
  field: "block",
  fieldLabel: "mb-2 block text-sm font-semibold text-ink-soft",
  fieldControl: "relative",
  fieldIcon: "absolute top-1/2 left-4 -translate-y-1/2 text-subtle",
  emailInput: "h-12 pl-11",
  passwordInput: "h-12 px-11",
  optionsRow: "flex items-center justify-end",
  forgotLink:
    "focus-ring rounded text-xs font-semibold text-muted hover:text-brand-700",
  visibilityButton:
    "focus-ring absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-2 text-subtle",
  submitButton: "mt-1 w-full",
  signUpPrompt: "mt-6 text-center text-sm text-muted",
  signUpLink: "focus-ring rounded font-semibold text-brand-700",
  guestLink:
    "focus-ring mx-auto mt-4 block w-fit rounded-lg text-sm font-medium text-subtle hover:text-brand-700",
} as const;
