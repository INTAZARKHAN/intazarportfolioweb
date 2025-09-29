import "./globals.css"
import Navbar from "@/components/Navbar"

export const metadata = {
  title: "Intazar Khan Portfolio",
  description: "Personal Portfolio Website",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        {/* Navbar show on every page */}
        <Navbar />

        <main className="max-w-6xl mx-auto p-6">{children}</main>
      </body>
    </html>
  )
}
