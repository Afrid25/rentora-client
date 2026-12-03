import { betterAuth } from "better-auth"
import { nextCookies } from "better-auth/next-js"
import { jwt } from "better-auth/plugins"
import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { MongoClient } from "mongodb"

import { DEFAULT_ROLE, SIGNUP_ROLES, type Role } from "@/lib/roles"

const MONGODB_URI = process.env.BETTER_AUTH_DATABASE_URL
if (!MONGODB_URI) {
  throw new Error("BETTER_AUTH_DATABASE_URL is missing in .env")
}

// Rentora's own database. Without a name the driver silently uses "test".
// The Express server must use this same name.
const DB_NAME = "rentoradb"

const client = new MongoClient(MONGODB_URI)
// Exported for admin user management (lib/actions/users.ts)
export const db = client.db(DB_NAME)

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),

  emailAndPassword: { enabled: true },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  // Extra fields saved on every user. phone/address are edited on My Profile.
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: DEFAULT_ROLE, input: true },
      phone: { type: "string", required: false, input: true },
      address: { type: "string", required: false, input: true },
    },
  },

  databaseHooks: {
    user: {
      create: {
        // Only allow customer/owner from sign-up. Anything else (including
        // "admin" or Google users with no role) becomes a customer.
        before: async (user) => {
          const role = SIGNUP_ROLES.includes(user.role as Role)
            ? user.role
            : DEFAULT_ROLE
          return { data: { ...user, role } }
        },
      },
      update: {
        // Users must not change their own role (e.g. customer -> admin)
        // through the profile update API. Role changes are done by the admin.
        before: async (user) => {
          const { role, ...safeData } = user
          if (role !== undefined) return { data: safeData }
        },
      },
    },
  },

  plugins: [
    // Signs a short-lived JWT (GET /api/auth/token) that the Express API
    // verifies with the public keys at /api/auth/jwks (verifyToken middleware).
    jwt({
      jwt: {
        expirationTime: "15m",
        definePayload: ({ user }) => ({
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        }),
      },
    }),
    // Lets server actions set auth cookies. Must stay last in the list.
    nextCookies(),
  ],
})
