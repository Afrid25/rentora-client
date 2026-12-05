export type Role = "customer" | "owner" | "admin"

// Roles a person can pick when registering. Admin is never self-assigned.
export const SIGNUP_ROLES: Role[] = ["customer", "owner"]

export const DEFAULT_ROLE: Role = "customer"

// Each role has its own dashboard
export const DASHBOARD_PATHS: Record<Role, string> = {
  customer: "/dashboard/client",
  owner: "/dashboard/owner",
  admin: "/dashboard/admin",
}

// Unknown or missing roles are treated as customers
export function getDashboardPath(role: string | null | undefined): string {
  return DASHBOARD_PATHS[role as Role] ?? DASHBOARD_PATHS[DEFAULT_ROLE]
}

// Where a user lands right after logging in or registering.
// We check who the user is first: customers come to rent, so they go to the
// home page to browse equipment; owners and admins come to manage listings,
// so they go straight to their dashboard.
// (A "?redirect=" back to a private page still wins; see getRedirectPath.)
export function getPathAfterLogin(role: string | null | undefined): string {
  return toRole(role) === "customer" ? "/" : getDashboardPath(role)
}

// Google sign-in leaves our site before we know the user's role, so Google
// sends them back to this page; it reads the role and applies the rule above.
export const AFTER_GOOGLE_LOGIN_PATH = "/continue"

// Narrows any stored value to a real role (unknown -> customer)
export function toRole(value: string | null | undefined): Role {
  return value === "customer" || value === "owner" || value === "admin" ? value : DEFAULT_ROLE
}
