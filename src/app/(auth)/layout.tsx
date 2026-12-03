import Navbar from "@/components/navbar/Navbar"

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-(--nav-h)">{children}</main>
    </>
  )
}
