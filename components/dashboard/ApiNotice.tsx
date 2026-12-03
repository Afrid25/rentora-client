import { PlugZap } from "lucide-react"

// Shown when the Express API could not be reached, so an empty table
// is not mistaken for "you have no data".
export default function ApiNotice({ error }: { error: string | null }) {
  if (!error) return null
  return (
    <div role="status" className="mb-6 flex items-start gap-3 rounded-lg border border-warning/30 bg-warning/10 px-4 py-3 text-sm">
      <PlugZap className="mt-0.5 size-4 shrink-0 text-warning" />
      <p>{error}</p>
    </div>
  )
}
