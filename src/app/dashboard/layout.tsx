import DashboardShell from "@/components/dashboard/DashboardShell"
import { requireUser } from "@/lib/dal"
import { toRole } from "@/lib/roles"

// Every /dashboard/* page gets the sidebar for the logged-in user's role.
// Each page still checks its own role (requireRole), because layouts
// do not re-run on every navigation.
export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await requireUser()

  return (
    <DashboardShell user={{ name: user.name, email: user.email, image: user.image, role: toRole(user.role) }}>
      {children}
    </DashboardShell>
  )
}
