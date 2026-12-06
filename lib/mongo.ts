import "server-only"

import { MongoClient } from "mongodb"

const MONGODB_URI = process.env.BETTER_AUTH_DATABASE_URL
if (!MONGODB_URI) {
  throw new Error("BETTER_AUTH_DATABASE_URL is missing in .env")
}

// Rentora's own database. Without a name the driver silently uses "test".
// The Express server must use this same name.
const DB_NAME = "rentoradb"

// One client per server instance (Vercel function / dev server), reused by every
// request and never closed. globalThis keeps it across dev hot reloads and across
// route bundles that load this module separately.
const globalForMongo = globalThis as typeof globalThis & { rentoraMongoClient?: MongoClient }

export const mongoClient = globalForMongo.rentoraMongoClient ?? new MongoClient(MONGODB_URI, { appName: "rentora-client" })
globalForMongo.rentoraMongoClient = mongoClient

export const db = mongoClient.db(DB_NAME)

// Why this exists: if the driver's first connection attempt fails (cold start,
// Atlas primary election, network blip), it closes its topology but keeps it, and
// never reconnects on its own: every later query fails with "Topology is closed"
// until the instance restarts. connect() builds a fresh topology when the old one
// is closed, returns at once when already connected, and shares one attempt
// between concurrent callers. Call it before database work.
export async function connectMongo(): Promise<void> {
  await mongoClient.connect()
}

// Start connecting at cold start. BetterAuth creates its indexes right after this
// module loads; they wait for this same attempt, so a failure reaches them as a
// temporary error and they are retried on the next request instead of given up.
connectMongo().catch((error: unknown) => {
  console.error("MongoDB connection failed, retrying on the next request:", error instanceof Error ? error.message : error)
})
