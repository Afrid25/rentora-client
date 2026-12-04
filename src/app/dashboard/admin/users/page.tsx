import { Trash2, UserX } from "lucide-react"

import ActionButton from "@/components/dashboard/ActionButton"
import { CellMedia, EmptyState, Table, TableCard, Td, Th, Tr } from "@/components/dashboard/DataTable"
import PageHeader from "@/components/dashboard/PageHeader"
import RoleSelect from "@/components/dashboard/RoleSelect"
import StatusBadge from "@/components/dashboard/StatusBadge"
import { deleteUser } from "@/lib/actions/users"
import { requireRole } from "@/lib/dal"
import { formatDate } from "@/lib/format"
import { getAllUsers } from "@/lib/users"

export const metadata = { title: "All Users | Rentora" }

export default async function AdminUsersPage() {
  const admin = await requireRole("admin")
  const users = await getAllUsers()

  return (
    <>
      <PageHeader eyebrow="Admin dashboard" title="All users" description="Change a user's role or remove their account." />

      <TableCard title="Accounts" count={users.length}>
        {users.length === 0 ? (
          <EmptyState icon={UserX} title="No users yet" description="People who register will appear here." />
        ) : (
          <Table>
            <thead>
              <tr>
                <Th>User</Th>
                <Th>Role</Th>
                <Th>Registered</Th>
                <Th>Change role</Th>
                <Th className="text-right">Actions</Th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                const isSelf = user.id === admin.id
                return (
                  <Tr key={user.id}>
                    <Td>
                      <CellMedia image={user.image} title={isSelf ? `${user.name} (you)` : user.name} subtitle={user.email} isRound />
                    </Td>
                    <Td>
                      <StatusBadge status={user.role} />
                    </Td>
                    <Td className="whitespace-nowrap text-muted">{formatDate(user.createdAt)}</Td>
                    <Td>
                      <RoleSelect key={user.role} userId={user.id} role={user.role} isSelf={isSelf} />
                    </Td>
                    <Td>
                      <div className="flex justify-end">
                        {!isSelf && (
                          <ActionButton
                            action={deleteUser.bind(null, user.id)}
                            label="Delete"
                            icon={<Trash2 />}
                            tone="danger"
                            confirmText={`Delete ${user.name}'s account? They will be logged out and cannot log in again.`}
                          />
                        )}
                      </div>
                    </Td>
                  </Tr>
                )
              })}
            </tbody>
          </Table>
        )}
      </TableCard>
    </>
  )
}
