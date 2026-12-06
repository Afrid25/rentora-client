# Rentora — Equipment Rental Platform

Rent construction, photography, farm, event and electronic equipment from verified owners — with clear prices, real availability and secure payment.

## Live Links

| | |
|---|---|
| Live site | https://rentora-client-one.vercel.app |
| Live API | https://তোমার-server-url.vercel.app |
| Client repo | https://github.com/Afrid25/rentora-client |
| Server repo | https://github.com/Afrid25/rentora-server |

## Project Goal

Renting equipment today is scattered across phone calls, social media posts and word of mouth. Prices are unclear, availability is a guess, and there is no way to know whether an owner or a listing can be trusted.

Rentora brings it into one transparent marketplace:

- **Verified listings** — every item is reviewed by an admin before it goes live.
- **Clear pricing** — daily, weekly or monthly rates in Taka (৳), with the total calculated for the exact dates and quantity.
- **Availability checks** — the server checks overlapping bookings before payment, so an item is never double-booked.
- **Secure payment** — checkout runs on Stripe, and the booking is only saved after the payment is confirmed.

## Who Uses It

**Customers (renters)**
Search and filter equipment, compare prices and details, save favorites, book for a date range and pay online. Their rentals and payment status are tracked in the dashboard.

**Equipment owners**
List idle equipment with photos and terms, edit or remove listings, and follow every rental of their equipment together with their earnings.

**Admins**
Approve or reject new listings, update or delete any listing, manage users and roles, and monitor all rentals and platform revenue.

## Why I Built It

Rentora is a full-stack portfolio project built to practise the features real products need: role-based authentication, server-side search and filtering, online payments, role-specific dashboards and analytics from live data. I chose an equipment-rental marketplace because it is a practical use case for Bangladesh, so prices are shown in Taka (৳) throughout.

## Key Features

### Public
- Home page with banner, 6 featured items, 6 categories, why choose us, how it works and customer reviews
- All Equipment page with search by name or location
- Filters for category, rental type, price range and availability, plus sorting by price and newest — all handled on the server
- Pagination
- Light and dark theme, saved in the browser
- Custom loading, error and 404 pages

### Customer
- Register with name, email, profile photo and a validated password, or continue with Google
- Equipment details page with owner information and rental terms
- Book Now form (dates, quantity, contact number, delivery address, notes) with live total and availability check
- Stripe Checkout, then a payment success page with the receipt
- Save and remove favorites
- My Rentals table with dates, total, payment status and booking status
- Editable profile (name, photo, phone, address)

### Owner
- Add equipment with image upload (imgbb); new listings wait as Pending for admin approval
- My Equipment table with view, update and delete
- Rentals of my equipment with customer, dates, quantity, amount and status
- Overview with total earnings, listed equipment, completed rentals and a monthly earnings chart

### Admin
- Overview with total users, equipment, bookings, pending approvals, completed rentals, revenue, a monthly bookings chart and users by role
- All Equipment: approve, reject, update or delete any listing
- All Users: change roles and remove accounts
- All Rentals across the platform

### Security
- Three roles — customer, owner and admin — checked on every dashboard page on the server
- The API receives a short-lived signed JWT and checks it with `verifyToken`, `verifyRenter`, `verifyOwner` and `verifyAdmin`
- Booking totals are calculated on the server from the stored price, never taken from the browser
- Payments are confirmed with Stripe on the server, and each Stripe session can create only one booking
- Users cannot change their own role; only an admin can
- All secrets are kept in environment variables

## Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| Next.js 16 (App Router) | Pages, server components, server actions and API routes |
| React 19 | UI library |
| TypeScript | Type safety across the app |
| Tailwind CSS 4 | Styling with a shared design-token theme |
| shadcn/ui + Base UI | Accessible UI primitives (buttons, dialogs, menus, tooltips) |
| BetterAuth | Email/password and Google login, sessions, roles and JWT for the API |
| BetterAuth MongoDB adapter | Stores users and sessions in MongoDB |
| Motion (Framer Motion) | Subtle animations in the banner, featured and categories sections |
| Recharts | Monthly bookings and earnings charts |
| Sonner | Toast notifications |
| Lucide React | Icons |
| next-themes | Light/dark theme without a flash on reload |
| Zod | Form and server action validation |
| Stripe | Creates Checkout sessions |
| imgbb API | Image hosting for profile and equipment photos |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express 5 | REST API |
| MongoDB + Mongoose | Database and schema validation |
| JWT verification (JWKS) | Checks tokens signed by the client's BetterAuth using its public keys |
| Stripe | Confirms paid Checkout sessions |
| CORS | Allows requests only from the client URL |
| dotenv | Loads environment variables |

## npm Packages Used

### Client

| Package | Purpose |
|---|---|
| `next` | React framework (App Router) |
| `react`, `react-dom` | UI rendering |
| `better-auth` | Authentication, sessions, Google login and JWT plugin |
| `@better-auth/mongo-adapter` | BetterAuth storage in MongoDB |
| `mongodb` | MongoDB driver for auth data and admin user management |
| `@base-ui/react` | Headless accessible components used by shadcn/ui |
| `shadcn` | shadcn/ui base styles |
| `class-variance-authority` | Button variants |
| `cn` | Merges Tailwind class names |
| `tw-animate-css` | Tailwind animation utilities |
| `motion` | Framer Motion animations |
| `recharts` | Dashboard charts |
| `sonner` | Toasts |
| `lucide-react` | Icons |
| `next-themes` | Theme switching |
| `zod` | Validation |
| `stripe` | Stripe Checkout sessions (server side) |
| `server-only` | Keeps server code out of the browser bundle |

Dev: `typescript`, `tailwindcss`, `@tailwindcss/postcss`, `eslint`, `eslint-config-next`, `prettier`, `prettier-plugin-tailwindcss`.

### Server

| Package | Purpose |
|---|---|
| `express` | REST API framework |
| `mongoose` | MongoDB models, validation and queries |
| `mongodb` | MongoDB driver |
| `stripe` | Verifies Stripe Checkout payments |
| `cors` | Cross-origin access for the client |
| `dotenv` | Environment variables |

## Run Locally

**Requirements:** Node.js 20+, a MongoDB database (for example MongoDB Atlas), a Stripe test account, a Google OAuth client and an imgbb API key.

1. **Clone both repositories**

   ```bash
   git clone https://github.com/Afrid25/rentora-server.git
   git clone https://github.com/Afrid25/rentora-client.git
   ```

2. **Start the server** (runs on http://localhost:5000)

   ```bash
   cd rentora-server
   npm install
   cp .env.example .env   # then fill in the values
   node index.js
   ```

3. **Start the client** (runs on http://localhost:3000)

   ```bash
   cd rentora-client
   npm install
   cp .env.example .env   # then fill in the values
   npm run dev
   ```

4. Open http://localhost:3000.

Nobody can sign up as admin from the website. Register an account, then promote it from the client folder:

```bash
npm run make-admin -- admin@example.com
```

Start the server first: the client calls the API, and the API reads the client's public keys from `CLIENT_URL/api/auth/jwks` to verify tokens. Both apps must use the same MongoDB database (`rentoradb`).

## Environment Variables

### Client (`rentora-client/.env`)

| Variable | Purpose |
|---|---|
| `BETTER_AUTH_SECRET` | Secret used by BetterAuth to sign sessions |
| `BETTER_AUTH_URL` | Public URL of the client (e.g. `http://localhost:3000`) |
| `BETTER_AUTH_DATABASE_URL` | MongoDB connection string for users and sessions |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `NEXT_PUBLIC_API_URL` | URL of the Express API (e.g. `http://localhost:5000`) |
| `IMGBB_API_KEY` | imgbb key for image uploads (used only on the server) |
| `STRIPE_SECRET_KEY` | Stripe secret key for creating Checkout sessions |

### Server (`rentora-server/.env`)

| Variable | Purpose |
|---|---|
| `PORT` | API port (default `5000`) |
| `CLIENT_URL` | Client URL, used for CORS and to load the JWT public keys |
| `MONGODB_URI` | MongoDB connection string (same database as the client) |
| `STRIPE_SECRET_KEY` | Stripe secret key for confirming payments |

## Demo Accounts

| Role | Email | Password |
|---|---|---|
| Admin | [email] | [password] |
| Owner | [email] | [password] |
| Customer | [email] | [password] |

## Author

**MD Afrid Foisal Opu**
GitHub: [github.com/Afrid25](https://github.com/Afrid25)
