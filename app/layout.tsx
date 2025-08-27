import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, DM_Sans } from "next/font/google"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "Nayem - Tech Entrepreneur & Developer",
  description:
    "Professional portfolio of Nayem - Expert in IT Support, Web Development, Android App Development, and Business Management. Founder of Tech For Tomorrow.",
  keywords:
    "web developer, android developer, IT support, digital marketing, SEO, tech entrepreneur, Tech For Tomorrow",
  authors: [{ name: "Nayem" }],
  creator: "Nayem",
  publisher: "Nayem",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nayem121.vercel.app",
    title: "Nayem - Tech Entrepreneur & Developer",
    description:
      "Professional portfolio showcasing expertise in web development, mobile apps, IT support, and digital marketing.",
    siteName: "Nayem Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nayem - Tech Entrepreneur & Developer",
    description:
      "Professional portfolio showcasing expertise in web development, mobile apps, IT support, and digital marketing.",
    creator: "@nayem121",
  },
icons: {
    icon: '/logo.ico',
  },
  generator: "Next.js",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
