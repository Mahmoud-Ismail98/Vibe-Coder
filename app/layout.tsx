import React from "react"
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: 'Mahmoud Ismail Ali | Front-End Developer',
  description: 'Front-End Web Developer specializing in React, Next.js, IoT dashboards, and real-time systems. Based in Cairo, Egypt.',
  keywords: ['Front-End Developer', 'React', 'Next.js', 'Vue.js', 'IoT', 'Web Developer', 'Cairo'],
  authors: [{ name: 'Mahmoud Ismail Ali' }],
  openGraph: {
    title: 'Mahmoud Ismail Ali | Front-End Developer',
    description: 'Front-End Web Developer specializing in React, Next.js, IoT dashboards, and real-time systems.',
    type: 'website',
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
