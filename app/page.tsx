"use client";

import { useState, useEffect } from "react";
import { tienda } from "@/lib/store";
import type { Pedido } from "@/patrones/clasesGenerales/Pedido";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, Truck, Clock, CheckCircle2, X, MapPin } from "lucide-react";

export default function HomePage() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);

  useEffect(() => {
    // Suscribirse a notificaciones para actualizar pedidos
    tienda.notificadorWeb.suscribirse(() => {
      // Actualizar la lista de pedidos cuando hay cambios
      setPedidos([...pedidos]);
    });
  }, [pedidos]);

  const consultarEstado = (pedidoId: number) => {
    const resultado = tienda.consultarEstadoPedido(pedidoId);
    if (resultado.pedido) {
      alert(`Pedido #${pedidoId}\nEstado: ${resultado.pedido.estado}`);
    }
  };

  const getEstadoIcon = (estado: string) => {
    switch (estado) {
      case "Pendiente":
        return <Clock className="h-5 w-5" />;
      case "Confirmado":
        return <CheckCircle2 className="h-5 w-5" />;
      case "En preparación":
        return <Package className="h-5 w-5" />;
      case "En camino":
        return <Truck className="h-5 w-5" />;
      case "Entregado":
        return <CheckCircle2 className="h-5 w-5" />;
      case "Cancelado":
        return <X className="h-5 w-5" />;
      default:
        return <Clock className="h-5 w-5" />;
    }
  };

  const getEstadoVariant = (
    estado: string
  ): "default" | "destructive" | "secondary" => {
    switch (estado) {
      case "Entregado":
        return "default";
      case "Cancelado":
        return "destructive";
      default:
        return "secondary";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Bienvenido a tu Tienda
          </h1>
          <p className="text-slate-600">
            Gestiona tus pedidos con el patrón Facade y Observer
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5 text-blue-600" />
                Catálogo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4">
                Explora nuestras camisetas personalizadas
              </p>
              <Button className="w-full">Ver Productos</Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-green-600" />
                Mis Pedidos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4">
                Rastrea tus envíos en tiempo real
              </p>
              <div className="space-y-2">
                {pedidos.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    No tienes pedidos activos
                  </p>
                ) : (
                  pedidos.map((pedido) => (
                    <div
                      key={pedido.idPedido}
                      className="flex items-center justify-between bg-white rounded p-2"
                    >
                      <div className="flex items-center gap-2">
                        {getEstadoIcon(pedido.estado)}
                        <span className="text-sm font-medium">
                          #{pedido.idPedido}
                        </span>
                      </div>
                      <Badge variant={getEstadoVariant(pedido.estado)}>
                        {pedido.estado}
                      </Badge>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-purple-600" />
                Información
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Aplicación desarrollada con patrones de diseño Facade y Observer
                para gestión de pedidos
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
