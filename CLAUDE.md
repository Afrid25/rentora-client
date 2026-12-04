@AGENTS.md

## Project conventions (MANDATORY)

- **TypeScript only:** `.tsx` for components/pages, `.ts` for logic. No `.js`/`.jsx` files.
- **Folders:** only routes live under `src/app/`. Everything else is at the repo root: `components/`, `lib/`, `types/`, `hooks/`, `public/`. The `@/` alias points to the repo root (`@/components/...`, `@/lib/...`). Never create `src/components` or `src/lib`.
- **Dashboard routes** (keep these paths):
  - Customer: `/dashboard/client` (My Rentals), `/dashboard/client/favorites`
  - Owner: `/dashboard/owner`, `/dashboard/owner/add-equipment`, `/dashboard/owner/equipment`, `/dashboard/owner/equipment/[id]/edit`, `/dashboard/owner/rentals`
  - Admin: `/dashboard/admin`, `/dashboard/admin/users`, `/dashboard/admin/equipment`, `/dashboard/admin/rentals`
  - Shared: `/dashboard/profile`; `/dashboard` itself redirects to the role's home (`getDashboardPath` in `lib/roles.ts`).
- **Sidebar:** `components/dashboard/DashboardShell.tsx` (drawer state) → `Sidebar`, `SidebarLink`, `MobileTopbar`, `UserCard`. Menus: `customerMenu` in `lib/dashboardMenu.ts`; per-role map `DASHBOARD_NAV` in `lib/dashboard-nav.ts`.
- **Route guards (server, `lib/dal.ts`):** `src/app/dashboard/layout.tsx` calls `requireUser()`; every role page also calls `requireRole("customer" | "owner" | "admin")` at the top, because layouts don't re-run on client navigation. Shared pages (profile) call `requireUser(path)`. Client components may read `useSession()` for display only, never for access control.

## Design System — Industrial Amber (MANDATORY)

Apply to every UI in this project. Every page must look like the same product: same heading, button, card, spacing and colors in light and dark mode.

UI stack: Next.js App Router + Tailwind v4 + shadcn (Base UI) + next-themes. Use no other UI libraries.

### Color tokens (exact values — do not alter)

| Token | Light (`:root`) | Dark (`[data-theme="dark"]`) | Use |
|---|---|---|---|
| `--bg` | #F7F6F3 | #0F141A | page background |
| `--surface` | #FFFFFF | #171D25 | cards, panels |
| `--surface-2` | #EFEDE8 | #1F2731 | subtle fills |
| `--text` | #14181F | #ECEDEF | body text |
| `--muted` | #5B6472 | #9AA3AF | secondary text |
| `--border` | #E4E2DD | #2A333F | borders |
| `--primary` | #1C2530 | #1C2530 | navbar, footer, dashboard sidebar |
| `--on-primary` | #FFFFFF | #FFFFFF | text on primary |
| `--accent` | #F5A524 | #F5A524 | CTAs only |
| `--on-accent` | #14181F | #14181F | text on accent |
| `--accent-hover` | #E0931A | #E0931A | CTA hover |
| `--link` | #B45309 | #F5A524 | links |
| `--success` | #15803D | — | |
| `--warning` | #B45309 | — | |
| `--danger` | #B91C1C | — | |

**Status badges** (use everywhere a table shows status):
- Approved/Paid/Completed: bg #DCFCE7, text #15803D.
- Pending: bg #FEF3C7, text #92400E.
- Rejected/Cancelled: bg #FEE2E2, text #B91C1C.
- Confirmed: bg #E2E8F0, text #1C2530.

**Charts** (Recharts): colors in order #F5A524, #1C2530, #64748B, #15803D; at most 3 series per chart.

### Typography
- Headings: Sora (500/600). Body: Inter. Load via `next/font/google` only.
- H1 48–56px (36px on mobile). Section title 32–36px. Body 16px, line-height 1.6.
- One heading style for all section titles site-wide.

### Components and layout
- **Buttons:** exactly two variants, both with 8px radius and identical on every page.
  - Primary: `bg-accent text-on-accent`, hover accent-hover.
  - Secondary: primary-color outline.
- **Cards:** surface background, 1px border, 12px radius, equal height in grids. Images use `aspect-[4/3] object-cover`.
- **Layout:** `max-w-7xl` container; sections `py-20` (`py-12` on mobile); consistent gaps.
- **Amber usage:** only for CTAs, the active nav/sidebar item, the focus ring and key highlights.
- **Banner:** real equipment photo with a ~60% #1C2530 overlay and text on top.
- **Theme toggle:** `data-theme` on `<html>`, persisted in localStorage, no flash on reload.
- **Footer social:** the new X logo, never the Twitter bird.

### Constraints
- No raw hex inside components: use tokens only (e.g. `bg-surface`, `text-muted`, `bg-accent text-on-accent`).
- Never put white text on amber, and never use amber as a full-section background.
- No gradients, glassmorphism, neon or heavy shadows.
- Keep WCAG AA contrast (≥4.5:1 for text).
- Do not invent new colors. If one is truly needed, propose it and wait for approval.
- Framer Motion only in the banner, featured and categories sections; keep it subtle and fast.
