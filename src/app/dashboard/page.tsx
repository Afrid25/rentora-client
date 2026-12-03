import { redirect } from "next/navigation"

import { getSession } from "@/lib/dal"
import { getDashboardPath } from "@/lib/roles"

// /dashboard has no page of its own: it sends each user to their role's dashboard
const DashboardPage = async () => {
  const session = await getSession()

  if (!session) redirect("/login?redirect=/dashboard")

  redirect(getDashboardPath(session.user.role))
}

export default DashboardPage
