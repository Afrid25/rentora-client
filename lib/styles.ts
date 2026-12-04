// Shared input style for every form (login, register, add equipment, booking)
export const inputClass =
  "h-11 w-full rounded-lg border bg-surface pr-3.5 pl-10 text-sm text-text transition-colors outline-none placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/30 disabled:opacity-50"

// Icon sitting inside the left side of an input
export const inputIconClass =
  "pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"

// Input/select without a left icon (dashboard forms)
export const fieldClass =
  "h-11 w-full rounded-lg border bg-surface px-3.5 text-sm text-text transition-colors outline-none placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/30 disabled:opacity-50"

export const textareaClass =
  "min-h-28 w-full rounded-lg border bg-surface px-3.5 py-3 text-sm text-text transition-colors outline-none placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/30 disabled:opacity-50"

// Small bordered button/link inside table rows (View, Edit, Remove ...)
export const rowButtonClass =
  "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium text-muted transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50"

// Quiet link/button at the bottom of the dashboard sidebar (Logout, Back to home)
export const sidebarExitClass =
  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-on-primary/75 transition-colors duration-150 hover:bg-on-primary/5 hover:text-on-primary"
