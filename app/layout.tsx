import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import SideNavbar from "@/components/SideNavbar"
import './globals.css'


export const metadata: Metadata = {
  title: "Clarusto – Connecting Trade & Logistics",
  description: "CLARUSTO is a parent company powering businesses in logistics and trade.",
  generator: "clarusto",
  keywords: ["clarusto", "logistics", "trade", "supply chain", "global commerce", "business solutions"],
  authors: [{ name: "Clarusto Group" }],
  
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">

        {/* Global Navbar */}
        <SideNavbar />

        {/* Page content shifted right */}
        <div className="ml-16 sm:ml-20">
          {children}
        </div>

      </body>
    </html>
  )
}

