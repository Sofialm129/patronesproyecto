"use client";

import { useState, useEffect } from "react";
import {
  tienda,
  getCarrito,
  eliminarDelCarrito,
  vaciarCarrito,
} from "@/lib/store";
import type { Camiseta } from "@/patrones/clasesGenerales/Camiseta";
import type { Pedido } from "@/patrones/clasesGenerales/Pedido";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  ShoppingCart,
  Package,
  CreditCard,
  MapPin,
  Truck,
  X,
  CheckCircle2,
  Clock,
  Trash2,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function CarritoPage() {
  const { toast } = useToast();

  const [carrito, setCarrito] = useState<Camiseta[]>([]);
  const [pedidoActual, setPedidoActual] = useState<Pedido | null>(null);
  const [estadoPedido, setEstadoPedido] = useState<string>("");

  const [direccion, setDireccion] = useState("Calle Falsa 123, Ciudad");
  const [metodoPago, setMetodoPago] = useState("Tarjeta de Crédito");

  const [procesandoCompra, setProcesandoCompra] = useState(false);
  const [cancelandoPedido, setCancelandoPedido] = useState(false);

  useEffect(() => {
    setCarrito(getCarrito());
    const intervalo = setInterval(() => {
      setCarrito([...getCarrito()]);
    }, 500);

    tienda.notificadorWeb.suscribirse((notificaciones) => {
      if (notificaciones.length > 0 && pedidoActual) {
        const ultimaNotif = notificaciones[0];
        if (ultimaNotif.pedidoId === pedidoActual.idPedido) {
          setEstadoPedido(ultimaNotif.mensaje.split(": ")[1]);
        }
      }
    });

    return () => clearInterval(intervalo);
  }, [pedidoActual]);

  const calcularTotal = () => {
    return carrito.reduce((total, item) => total + item.precio, 0);
  };

  const handleEliminar = (index: number) => {
    eliminarDelCarrito(index);
    setCarrito([...getCarrito()]);
    toast({
      title: "Producto eliminado",
      description: "El producto ha sido eliminado del carrito",
    });
  };

  const handleRealizarCompra = async () => {
    setProcesandoCompra(true);

    try {
      const resultado = await tienda.realizarCompra(
        1,
        carrito,
        direccion,
        metodoPago
      );

      if (resultado.exito && resultado.pedido) {
        setPedidoActual(resultado.pedido);
        setEstadoPedido(resultado.pedido.estado);
        vaciarCarrito();
        setCarrito([]);

        toast({
          title: "Compra exitosa",
          description: resultado.mensaje,
        });

        tienda.simularProgresoEntrega(resultado.pedido.idPedido);
      } else {
        toast({
          title: "Error en la compra",
          description: resultado.mensaje,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Hubo un problema al procesar tu compra",
        variant: "destructive",
      });
    } finally {
      setProcesandoCompra(false);
    }
  };

  const handleCancelarPedido = async () => {
    if (!pedidoActual) return;

    setCancelandoPedido(true);

    try {
      const resultado = await tienda.cancelarPedido(pedidoActual.idPedido);

      if (resultado.exito) {
        setEstadoPedido("Cancelado");
        toast({
          title: "Pedido cancelado",
          description: resultado.mensaje,
        });
      } else {
        toast({
          title: "No se pudo cancelar",
          description: resultado.mensaje,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Hubo un problema al cancelar tu pedido",
        variant: "destructive",
      });
    } finally {
      setCancelandoPedido(false);
    }
  };

  const handleConsultarEstado = () => {
    if (!pedidoActual) return;

    const resultado = tienda.consultarEstadoPedido(pedidoActual.idPedido);

    if (resultado.encontrado && resultado.pedido) {
      toast({
        title: `Pedido #${pedidoActual.idPedido}`,
        description: resultado.mensaje,
      });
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Carrito y Checkout
          </h1>
          <p className="text-slate-600">
            Completa tu compra y rastrea tu pedido
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Carrito de Compras ({carrito.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {carrito.length === 0 ? (
                  <p className="text-center text-slate-500 py-8">
                    El carrito está vacío
                  </p>
                ) : (
                  <div className="space-y-4">
                    {carrito.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between border-b pb-4 last:border-b-0"
                      >
                        <div className="flex-1">
                          <h3 className="font-semibold text-slate-900">
                            Camiseta {item.estampado}
                          </h3>
                          <p className="text-sm text-slate-600">
                            {item.talla} • {item.color} • {item.material}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <p className="font-bold text-lg text-slate-900">
                            ${item.precio.toFixed(2)}
                          </p>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEliminar(index)}
                            className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}

                    <Separator />

                    <div className="flex items-center justify-between text-xl font-bold">
                      <span>Total:</span>
                      <span className="text-green-600">
                        ${calcularTotal().toFixed(2)}
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Información de Envío
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="direccion">Dirección de entrega</Label>
                  <Input
                    id="direccion"
                    value={direccion}
                    onChange={(e) => setDireccion(e.target.value)}
                    placeholder="Ingresa tu dirección"
                  />
                </div>

                <div>
                  <Label htmlFor="metodoPago">Método de pago</Label>
                  <select
                    id="metodoPago"
                    value={metodoPago}
                    onChange={(e) => setMetodoPago(e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                  >
                    <option>Tarjeta de Crédito</option>
                    <option>Tarjeta de Débito</option>
                    <option>PayPal</option>
                  </select>
                </div>

                <Button
                  onClick={handleRealizarCompra}
                  disabled={carrito.length === 0 || procesandoCompra}
                  className="w-full"
                  size="lg"
                >
                  <CreditCard className="mr-2 h-5 w-5" />
                  {procesandoCompra ? "Procesando..." : "Realizar Compra"}
                </Button>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Estado del Pedido
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!pedidoActual ? (
                  <div className="text-center py-12">
                    <Package className="mx-auto h-16 w-16 text-slate-300 mb-4" />
                    <p className="text-slate-500">
                      Aún no has realizado ningún pedido
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="bg-slate-50 rounded-lg p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">Pedido #</span>
                        <span className="font-mono font-bold">
                          {pedidoActual.idPedido}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">Fecha:</span>
                        <span className="text-sm">
                          {pedidoActual.fechaCreacion.toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">Total:</span>
                        <span className="font-bold text-green-600">
                          ${pedidoActual.calcularTotal().toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <div className="text-center py-6">
                      <div className="inline-flex items-center justify-center mb-4">
                        <div className="rounded-full bg-blue-100 p-4 text-blue-600">
                          {getEstadoIcon(estadoPedido)}
                        </div>
                      </div>
                      <Badge
                        variant={getEstadoVariant(estadoPedido)}
                        className="text-lg px-6 py-2"
                      >
                        {estadoPedido || "Cargando..."}
                      </Badge>
                      <p className="text-sm text-slate-500 mt-2">
                        Actualización automática con patrón Observer
                      </p>
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Dirección de entrega:
                      </h4>
                      <p className="text-slate-600">{pedidoActual.direccion}</p>
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-3">Productos:</h4>
                      <div className="space-y-2">
                        {pedidoActual.productos.map((producto, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between text-sm bg-slate-50 rounded p-2"
                          >
                            <span>
                              Camiseta {producto.estampado} ({producto.talla})
                            </span>
                            <span className="font-semibold">
                              ${producto.precio.toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 border-t pt-4">
                      <Button
                        onClick={handleConsultarEstado}
                        variant="outline"
                        className="flex-1 bg-transparent"
                      >
                        Consultar Estado
                      </Button>
                      <Button
                        onClick={handleCancelarPedido}
                        disabled={
                          estadoPedido === "Cancelado" ||
                          estadoPedido === "Entregado" ||
                          cancelandoPedido
                        }
                        variant="destructive"
                        className="flex-1"
                      >
                        <X className="mr-2 h-4 w-4" />
                        {cancelandoPedido ? "Cancelando..." : "Cancelar"}
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
