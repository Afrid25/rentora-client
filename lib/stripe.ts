import "server-only"

import Stripe from "stripe"

let client: Stripe | null = null

// Created on first use, so a missing key gives a clear error at request time
// instead of crashing the build.
export function getStripe(): Stripe {
  const secretKey = process.env.STRIPE_SECRET_KEY
  if (!secretKey) throw new Error("STRIPE_SECRET_KEY is missing in .env")

  client ??= new Stripe(secretKey)
  return client
}
