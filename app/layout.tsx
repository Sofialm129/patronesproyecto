import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
// <CHANGE> Importar Navbar y Toaster
import { Navbar } from "@/components/navbar"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  // <CHANGE> Actualizar metadata
  title: "Tienda de Camisetas",
  description: "Aplicación con patrón Facade y Observer",
  // ... existing code ...
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {/* <CHANGE> Añadir Navbar */}
        <Navbar />
        {children}
        {/* <CHANGE> Añadir Toaster para notificaciones */}
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
