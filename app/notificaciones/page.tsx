"use client";

import { useState, useEffect } from "react";
import { tienda } from "@/lib/store";
import type { NotificacionWeb } from "@/patrones/observer/NotificadorWeb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, CheckCheck, Package } from "lucide-react";

export default function NotificacionesPage() {
  const [notificaciones, setNotificaciones] = useState<NotificacionWeb[]>([]);

  useEffect(() => {
    setNotificaciones(tienda.notificadorWeb.obtenerNotificaciones());

    tienda.notificadorWeb.suscribirse((nuevasNotificaciones) => {
      setNotificaciones(nuevasNotificaciones);
    });
  }, []);

  const marcarComoLeida = (id: string) => {
    tienda.notificadorWeb.marcarComoLeida(id);
    setNotificaciones(tienda.notificadorWeb.obtenerNotificaciones());
  };

  const marcarTodasComoLeidas = () => {
    tienda.notificadorWeb.marcarTodasComoLeidas();
    setNotificaciones(tienda.notificadorWeb.obtenerNotificaciones());
  };

  const noLeidas = notificaciones.filter((n) => !n.leida).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
                <Bell className="h-8 w-8" />
                Notificaciones
              </h1>
              <p className="text-slate-600">
                Actualizaciones en tiempo real con patrón Observer
              </p>
            </div>
            {noLeidas > 0 && (
              <Button onClick={marcarTodasComoLeidas} variant="outline">
                <CheckCheck className="mr-2 h-4 w-4" />
                Marcar todas como leídas
              </Button>
            )}
          </div>
        </header>

        {notificaciones.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Bell className="mx-auto h-16 w-16 text-slate-300 mb-4" />
              <p className="text-slate-500">No tienes notificaciones</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {notificaciones.map((notif) => (
              <Card
                key={notif.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  !notif.leida
                    ? "border-l-4 border-l-blue-500 bg-blue-50/50"
                    : "bg-white"
                }`}
                onClick={() => !notif.leida && marcarComoLeida(notif.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`rounded-full p-2 ${
                          !notif.leida
                            ? "bg-blue-100 text-blue-600"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        <Package className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-base">
                          {notif.titulo}
                        </CardTitle>
                        <p className="text-sm text-slate-600 mt-1">
                          {notif.mensaje}
                        </p>
                      </div>
                    </div>
                    {!notif.leida && <Badge>Nueva</Badge>}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-xs text-slate-500">
                    {notif.fecha.toLocaleString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {noLeidas > 0 && (
          <div className="mt-6 text-center">
            <Badge variant="secondary" className="text-sm">
              {noLeidas} notificación{noLeidas !== 1 ? "es" : ""} sin leer
            </Badge>
          </div>
        )}
      </div>
    </div>
  );
}
