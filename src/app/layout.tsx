import type { Metadata } from "next"
import { Inter, Sora } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-sora",
})

export const metadata: Metadata = {
  title: "Rentora | Equipment Rental Platform",
  description:
    "Rent construction, photography, event and farm equipment from verified owners.",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: next-themes sets data-theme before React loads
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${sora.variable} antialiased`}
    >
      <body>
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
