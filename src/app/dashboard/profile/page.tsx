import { CalendarDays, Mail, MapPin, Phone } from "lucide-react"

import PageHeader from "@/components/dashboard/PageHeader"
import ProfileForm from "@/components/dashboard/ProfileForm"
import StatusBadge from "@/components/dashboard/StatusBadge"
import { requireUser } from "@/lib/dal"
import { ROLE_LABELS } from "@/lib/dashboard-nav"
import { formatDate } from "@/lib/format"
import { toRole } from "@/lib/roles"

export const metadata = { title: "My Profile | Rentora" }

// Shared by customers, owners and admins
export default async function ProfilePage() {
  const user = await requireUser("/dashboard/profile")
  const role = toRole(user.role)

  const details = [
    { icon: Mail, value: user.email },
    { icon: Phone, value: user.phone || "No phone added" },
    { icon: MapPin, value: user.address || "No address added" },
    { icon: CalendarDays, value: `Member since ${formatDate(user.createdAt)}` },
  ]

  return (
    <>
      <PageHeader eyebrow={ROLE_LABELS[role]} title="My profile" description="This is how owners and customers see you on Rentora." />

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Summary card */}
        <aside className="h-fit overflow-hidden rounded-xl border bg-surface">
          <div className="h-20 bg-primary" />
          <div className="-mt-10 px-6 pb-6">
            {user.image ? (
              // eslint-disable-next-line @next/next/no-img-element -- avatar can come from any host
              <img src={user.image} alt="" className="size-20 rounded-full border-4 border-surface object-cover" />
            ) : (
              <span className="grid size-20 place-items-center rounded-full border-4 border-surface bg-accent font-heading text-2xl font-semibold text-on-accent">
                {user.name.charAt(0).toUpperCase()}
              </span>
            )}
            <h2 className="mt-3 text-xl">{user.name}</h2>
            <div className="mt-2">
              <StatusBadge status={role} />
            </div>

            <ul className="mt-6 space-y-3 border-t pt-5 text-sm">
              {details.map(({ icon: Icon, value }) => (
                <li key={value} className="flex items-start gap-3 text-muted">
                  <Icon className="mt-0.5 size-4 shrink-0" />
                  <span className="break-words">{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <ProfileForm
          initial={{
            name: user.name,
            email: user.email,
            image: user.image ?? "",
            phone: user.phone ?? "",
            address: user.address ?? "",
          }}
        />
      </div>
    </>
  )
}
