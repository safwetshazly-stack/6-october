import type React from "react"
import type { Metadata } from "next"
import { Cairo, Inter } from "next/font/google"
import "./globals.css"

const cairo = Cairo({ subsets: ["arabic"], variable: "--font-cairo" })
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "لولاهم - أبطال حرب أكتوبر",
  description: "منصة تفاعلية توثق سيرة 100 بطل من أبطال حرب أكتوبر المجيدة",
  keywords: "حرب أكتوبر, أبطال مصر, تاريخ عسكري, 6 أكتوبر",
  openGraph: {
    title: "لولاهم - أبطال حرب أكتوبر",
    description: "توثيق تفاعلي لـ100 بطل من أبطال حرب أكتوبر",
    url: "https://lolahom.com",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${inter.variable}`}>
      <head>
        <meta name="theme-color" content="#D4AF37" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="font-cairo bg-background text-foreground">{children}</body>
    </html>
  )
}
