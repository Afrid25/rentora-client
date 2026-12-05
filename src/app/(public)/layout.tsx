import Footer from "@/components/footer/Footer"
import Navbar from "@/components/navbar/Navbar"

export default function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-(--nav-h)">{children}</main>
      <Footer />
    </>
  )
}
