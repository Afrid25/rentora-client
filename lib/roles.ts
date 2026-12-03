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

// Narrows any stored value to a real role (unknown -> customer)
export function toRole(value: string | null | undefined): Role {
  return value === "customer" || value === "owner" || value === "admin" ? value : DEFAULT_ROLE
}
