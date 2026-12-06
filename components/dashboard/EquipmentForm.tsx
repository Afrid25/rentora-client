"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Save } from "lucide-react"
import { toast } from "sonner"

import PhotoField from "@/components/forms/PhotoField"
import { Button } from "@/components/ui/button"
import { fieldClass, textareaClass } from "@/lib/styles"
import {
  CATEGORY_OPTIONS,
  CONDITION_OPTIONS,
  RENTAL_TYPE_OPTIONS,
  type ActionResult,
  type EquipmentInput,
} from "@/types/dashboard"

type Props = {
  /** createEquipment, or updateEquipment.bind(null, id) */
  saveAction: (input: EquipmentInput) => Promise<ActionResult>
  initial?: EquipmentInput
  submitLabel: string
  /** Where to go after a successful save (owner list by default) */
  redirectTo?: string
  /** Short note next to the buttons */
  footerNote?: string
}

const OWNER_NOTE = "New and edited listings stay Pending until an admin approves them."

const EMPTY: EquipmentInput = {
  name: "",
  description: "",
  category: "",
  location: "",
  price: 0,
  rentalType: "Daily",
  quantity: 1,
  condition: "",
  brand: "",
  model: "",
  image: "",
  terms: "",
}

function Field({ label, htmlFor, children, className }: { label: string; htmlFor: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`space-y-1.5 ${className ?? ""}`}>
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      {children}
    </div>
  )
}

function FormCard({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 rounded-xl border bg-surface p-5 sm:p-6 lg:grid-cols-[220px_1fr]">
      <div>
        <h2 className="text-lg">{title}</h2>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </section>
  )
}

export default function EquipmentForm({
  saveAction,
  initial = EMPTY,
  submitLabel,
  redirectTo = "/dashboard/owner/equipment",
  footerNote = OWNER_NOTE,
}: Props) {
  const router = useRouter()
  const [form, setForm] = useState<EquipmentInput>(initial)
  const [isUploading, setIsUploading] = useState(false)
  const [isPending, startTransition] = useTransition()

  const isBusy = isPending || isUploading

  // One updater for every field: update("name")(value)
  function update<K extends keyof EquipmentInput>(key: K) {
    return (value: EquipmentInput[K]) => setForm((prev) => ({ ...prev, [key]: value }))
  }

  function text(key: keyof EquipmentInput) {
    return (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      update(key)(event.target.value as never)
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!form.image) return toast.error("Please add an equipment photo")

    startTransition(async () => {
      const result = await saveAction(form)
      if (!result.ok) {
        toast.error(result.message)
        return
      }
      toast.success(result.message)
      router.push(redirectTo)
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FormCard title="Basic details" description="What renters see first on the listing.">
        <Field label="Equipment name" htmlFor="name" className="sm:col-span-2">
          <input id="name" required placeholder="e.g. CAT 320 Excavator" value={form.name} onChange={text("name")} disabled={isBusy} className={fieldClass} />
        </Field>
        <Field label="Category" htmlFor="category">
          <select id="category" required value={form.category} onChange={text("category")} disabled={isBusy} className={fieldClass}>
            <option value="" disabled>
              Choose a category
            </option>
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field label="Condition" htmlFor="condition">
          <select id="condition" required value={form.condition} onChange={text("condition")} disabled={isBusy} className={fieldClass}>
            <option value="" disabled>
              Choose condition
            </option>
            {CONDITION_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field label="Brand" htmlFor="brand">
          <input id="brand" required placeholder="e.g. Caterpillar" value={form.brand} onChange={text("brand")} disabled={isBusy} className={fieldClass} />
        </Field>
        <Field label="Model" htmlFor="model">
          <input id="model" required placeholder="e.g. 320 GC" value={form.model} onChange={text("model")} disabled={isBusy} className={fieldClass} />
        </Field>
        <Field label="Description" htmlFor="description" className="sm:col-span-2">
          <textarea
            id="description"
            required
            placeholder="Capacity, features, what is included..."
            value={form.description}
            onChange={text("description")}
            disabled={isBusy}
            className={textareaClass}
          />
        </Field>
      </FormCard>

      <FormCard title="Pricing & availability" description="Price is per rental period. Quantity is how many units you can rent out.">
        <Field label="Price (৳ BDT)" htmlFor="price">
          <input
            id="price"
            type="number"
            min={1}
            step="any"
            required
            value={form.price || ""}
            onChange={(event) => update("price")(event.target.valueAsNumber || 0)}
            disabled={isBusy}
            className={fieldClass}
          />
        </Field>
        <Field label="Rental type" htmlFor="rentalType">
          <select id="rentalType" value={form.rentalType} onChange={text("rentalType")} disabled={isBusy} className={fieldClass}>
            {RENTAL_TYPE_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field label="Available quantity" htmlFor="quantity">
          <input
            id="quantity"
            type="number"
            min={1}
            step={1}
            required
            value={form.quantity || ""}
            onChange={(event) => update("quantity")(event.target.valueAsNumber || 0)}
            disabled={isBusy}
            className={fieldClass}
          />
        </Field>
        <Field label="Location" htmlFor="location">
          <input id="location" required placeholder="e.g. Dhaka, Gulshan" value={form.location} onChange={text("location")} disabled={isBusy} className={fieldClass} />
        </Field>
      </FormCard>

      <FormCard title="Photo" description="A clear, well-lit photo gets more bookings. Shown at a 4:3 ratio.">
        <div className="sm:col-span-2">
          <PhotoField
            id="image"
            label="Equipment photo"
            shape="wide"
            value={form.image}
            onChange={update("image")}
            isDisabled={isPending}
            onUploadingChange={setIsUploading}
          />
        </div>
      </FormCard>

      <FormCard title="Rental terms" description="Deposit, fuel, damage policy, operator rules...">
        <Field label="Terms & conditions" htmlFor="terms" className="sm:col-span-2">
          <textarea
            id="terms"
            required
            placeholder="e.g. Security deposit of ৳5,000. Renter covers fuel. Damage is charged at repair cost."
            value={form.terms}
            onChange={text("terms")}
            disabled={isBusy}
            className={textareaClass}
          />
        </Field>
      </FormCard>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
        <p className="text-sm text-muted sm:mr-auto">{footerNote}</p>
        <Button type="button" variant="secondary" onClick={() => router.back()} disabled={isPending}>
          Cancel
        </Button>
        <Button type="submit" disabled={isBusy}>
          <Save /> {isPending ? "Saving..." : submitLabel}
        </Button>
      </div>
    </form>
  )
}
