// 🎭 PATRÓN FACADE - Simplifica la interacción con múltiples servicios
import { PaymentService } from "./PaymentService";
import { PedidoService } from "../observer/PedidoService";
import { InventarioService } from "./InventarioService";
import { NotificadorWeb } from "../observer/NotificadorWeb";
import { NotificadorEmail } from "../observer/NotificadorEmail";
import type { Camiseta } from "../clasesGenerales/Camiseta";
import type { Pedido } from "../clasesGenerales/Pedido";

export class TiendaOnline {
  private paymentService: PaymentService;
  private pedidoService: PedidoService;
  public inventarioService: InventarioService;
  public notificadorWeb: NotificadorWeb;
  private notificadorEmail: NotificadorEmail;

  constructor() {
    this.paymentService = new PaymentService();
    this.pedidoService = new PedidoService();
    this.inventarioService = new InventarioService();

    this.notificadorWeb = new NotificadorWeb();
    this.notificadorEmail = new NotificadorEmail();

    this.pedidoService.registrarObservador(this.notificadorWeb);
    this.pedidoService.registrarObservador(this.notificadorEmail);
    console.log("👁️ Notificadores Web y Email registrados automáticamente");
  }

  // 🛒 Realizar Compra - Orquesta múltiples servicios
  async realizarCompra(
    clienteId: number,
    productos: Camiseta[],
    direccion: string,
    metodoPago: string
  ): Promise<{ exito: boolean; pedido?: Pedido; mensaje: string }> {
    console.log("🏪 Iniciando proceso de compra...");

    // 1. Verificar y reservar stock
    const stockDisponible = this.inventarioService.reservarStock(productos);
    if (!stockDisponible) {
      return {
        exito: false,
        mensaje: "No hay stock suficiente para completar la compra",
      };
    }

    // 2. Crear pedido
    const pedido = this.pedidoService.crearPedido(
      clienteId,
      direccion,
      productos
    );
    const total = pedido.calcularTotal();

    // 3. Procesar pago
    const pagoExitoso = await this.paymentService.procesarPago(
      total,
      metodoPago
    );

    if (!pagoExitoso) {
      // Si el pago falla, liberar el stock
      this.inventarioService.liberarStock(productos);
      this.pedidoService.actualizarEstado(
        pedido.idPedido,
        "Cancelado - Pago rechazado"
      );
      return {
        exito: false,
        pedido,
        mensaje: "El pago fue rechazado. Intenta con otro método de pago.",
      };
    }

    // 4. Actualizar estado del pedido
    this.pedidoService.actualizarEstado(pedido.idPedido, "Confirmado");

    console.log("✅ Compra realizada exitosamente");
    return {
      exito: true,
      pedido,
      mensaje: "¡Compra realizada con éxito!",
    };
  }

  // 🔍 Consultar Estado del Pedido
  consultarEstadoPedido(pedidoId: number): {
    encontrado: boolean;
    pedido?: Pedido;
    mensaje: string;
  } {
    console.log(`🔍 Consultando pedido #${pedidoId}...`);
    const pedido = this.pedidoService.obtenerPedido(pedidoId);

    if (!pedido) {
      return {
        encontrado: false,
        mensaje: "Pedido no encontrado",
      };
    }

    return {
      encontrado: true,
      pedido,
      mensaje: `Estado actual: ${pedido.estado}`,
    };
  }

  // ❌ Cancelar Pedido
  async cancelarPedido(pedidoId: number): Promise<{
    exito: boolean;
    mensaje: string;
  }> {
    console.log(`❌ Cancelando pedido #${pedidoId}...`);

    const pedido = this.pedidoService.obtenerPedido(pedidoId);

    if (!pedido) {
      return {
        exito: false,
        mensaje: "Pedido no encontrado",
      };
    }

    if (pedido.estado === "Entregado") {
      return {
        exito: false,
        mensaje: "No se puede cancelar un pedido ya entregado",
      };
    }

    if (pedido.estado === "Cancelado") {
      return {
        exito: false,
        mensaje: "El pedido ya está cancelado",
      };
    }

    // 1. Procesar rembolso si ya se pagó
    if (pedido.estado !== "Pendiente") {
      const total = pedido.calcularTotal();
      await this.paymentService.rembolsarPago(total);
    }

    // 2. Liberar stock
    this.inventarioService.liberarStock(pedido.productos);

    // 3. Actualizar estado
    this.pedidoService.actualizarEstado(pedidoId, "Cancelado");

    console.log("✅ Pedido cancelado exitosamente");
    return {
      exito: true,
      mensaje: "Pedido cancelado exitosamente. Tu reembolso será procesado.",
    };
  }

  // Método para registrar observadores desde fuera
  registrarObservador(observador: any): void {
    this.pedidoService.registrarObservador(observador);
  }

  // Simular cambios de estado para demostración
  simularProgresoEntrega(pedidoId: number): void {
    const estados = ["En preparación", "En camino", "Entregado"];
    let indice = 0;

    const intervalo = setInterval(() => {
      if (indice < estados.length) {
        this.pedidoService.actualizarEstado(pedidoId, estados[indice]);
        indice++;
      } else {
        clearInterval(intervalo);
      }
    }, 5000);
  }
}
