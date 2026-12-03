// Promotes an existing account to admin.
//
// Nobody can sign up as admin from the website (lib/auth.ts blocks it), so:
//   1. Register normally at /register (e.g. admin@rentora.com + a password)
//   2. Run:  npm run make-admin -- admin@rentora.com
//   3. Log in at /login with that email/password -> you land on /dashboard/admin
//
// After that, the admin can promote other users from Dashboard -> All Users.

import { MongoClient } from "mongodb"

const DB_NAME = "rentoradb" // must match lib/auth.ts
const email = process.argv[2]?.trim().toLowerCase()

if (!email) {
  console.error("Usage: npm run make-admin -- <email>")
  process.exit(1)
}

const uri = process.env.BETTER_AUTH_DATABASE_URL
if (!uri) {
  console.error("BETTER_AUTH_DATABASE_URL is missing. Run through npm so .env is loaded.")
  process.exit(1)
}

const client = new MongoClient(uri)

try {
  await client.connect()
  const users = client.db(DB_NAME).collection("user")

  const result = await users.updateOne({ email }, { $set: { role: "admin", updatedAt: new Date() } })

  if (result.matchedCount === 0) {
    console.error(`No account found for ${email}. Register it at /register first.`)
    process.exitCode = 1
  } else {
    console.log(`${email} is now an admin. Log out and log in again to open /dashboard/admin.`)
  }
} finally {
  await client.close()
}
