"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ShoppingCart, Bell, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { tienda, getCarrito } from "@/lib/store"

export function Navbar() {
  const pathname = usePathname()
  const [cantidadCarrito, setCantidadCarrito] = useState(0)
  const [notificacionesNoLeidas, setNotificacionesNoLeidas] = useState(0)

  useEffect(() => {
    // Actualizar cantidad del carrito
    const actualizarCarrito = () => {
      setCantidadCarrito(getCarrito().length)
    }

    actualizarCarrito()
    const intervalo = setInterval(actualizarCarrito, 1000)

    // Suscribirse a las notificaciones
    tienda.notificadorWeb.suscribirse((notificaciones) => {
      setNotificacionesNoLeidas(notificaciones.filter((n) => !n.leida).length)
    })

    return () => clearInterval(intervalo)
  }, [])

  return (
    <nav className="border-b bg-white shadow-sm sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Package className="h-6 w-6 text-blue-600" />
            <span className="text-xl font-bold text-slate-900">Tienda Camisetas</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link href="/notificaciones">
              <Button variant={pathname === "/notificaciones" ? "default" : "ghost"} size="icon" className="relative">
                <Bell className="h-5 w-5" />
                {notificacionesNoLeidas > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {notificacionesNoLeidas}
                  </Badge>
                )}
              </Button>
            </Link>

            <Link href="/carrito">
              <Button variant={pathname === "/carrito" ? "default" : "ghost"} size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cantidadCarrito > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {cantidadCarrito}
                  </Badge>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
