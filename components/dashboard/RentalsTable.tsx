import { CalendarX2 } from "lucide-react"

import { CellMedia, EmptyState, Table, TableCard, Td, Th, Tr } from "@/components/dashboard/DataTable"
import StatusBadge from "@/components/dashboard/StatusBadge"
import { formatCurrency, formatDate, rentalDays } from "@/lib/format"
import type { Booking } from "@/types/dashboard"

type Props = {
  bookings: Booking[]
  /** customer = My Rentals, owner = rentals of my equipment, admin = every rental */
  view: "customer" | "owner" | "admin"
  title: string
  emptyText: string
  emptyAction?: React.ReactNode
}

function Duration({ booking }: { booking: Booking }) {
  const days = rentalDays(booking.startDate, booking.endDate)
  return (
    <div>
      <p className="whitespace-nowrap">
        {formatDate(booking.startDate)} – {formatDate(booking.endDate)}
      </p>
      <p className="text-xs text-muted">
        {days} {days === 1 ? "day" : "days"}
      </p>
    </div>
  )
}

export default function RentalsTable({ bookings, view, title, emptyText, emptyAction }: Props) {
  if (bookings.length === 0) {
    return (
      <TableCard title={title} count={0}>
        <EmptyState icon={CalendarX2} title="No rentals yet" description={emptyText} action={emptyAction} />
      </TableCard>
    )
  }

  return (
    <TableCard title={title} count={bookings.length}>
      <Table>
        <thead>
          <tr>
            <Th>Equipment</Th>
            {view !== "customer" && <Th>Customer</Th>}
            {view === "admin" && <Th>Owner</Th>}
            {view === "customer" ? (
              <>
                <Th>Start</Th>
                <Th>End</Th>
                <Th>Booked on</Th>
              </>
            ) : (
              <Th>Duration</Th>
            )}
            {view === "owner" && <Th>Qty</Th>}
            <Th className="text-right">{view === "customer" ? "Total" : "Amount"}</Th>
            <Th>Payment</Th>
            <Th>Booking</Th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <Tr key={booking._id}>
              <Td>
                <CellMedia image={booking.equipment.image} title={booking.equipment.name} subtitle={booking.equipment.category} />
              </Td>
              {view !== "customer" && (
                <Td>
                  <p className="font-medium">{booking.customer.name}</p>
                  <p className="text-xs text-muted">{booking.customer.phone ?? booking.customer.email}</p>
                </Td>
              )}
              {view === "admin" && (
                <Td>
                  <p className="font-medium">{booking.owner.name}</p>
                  <p className="text-xs text-muted">{booking.owner.email}</p>
                </Td>
              )}
              {view === "customer" ? (
                <>
                  <Td className="whitespace-nowrap">{formatDate(booking.startDate)}</Td>
                  <Td className="whitespace-nowrap">{formatDate(booking.endDate)}</Td>
                  <Td className="whitespace-nowrap text-muted">{formatDate(booking.createdAt)}</Td>
                </>
              ) : (
                <Td>
                  <Duration booking={booking} />
                </Td>
              )}
              {view === "owner" && <Td>{booking.quantity}</Td>}
              <Td className="text-right font-semibold">{formatCurrency(booking.totalAmount)}</Td>
              <Td>
                <StatusBadge status={booking.paymentStatus} />
              </Td>
              <Td>
                <StatusBadge status={booking.bookingStatus} />
              </Td>
            </Tr>
          ))}
        </tbody>
      </Table>
    </TableCard>
  )
}
