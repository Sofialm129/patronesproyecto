// Implementación del notificador web
import type { Notificador } from "./Notificador";
import type { Pedido } from "../clasesGenerales/Pedido";

export interface NotificacionWeb {
  id: string;
  titulo: string;
  mensaje: string;
  fecha: Date;
  leida: boolean;
  pedidoId: number;
}

export class NotificadorWeb implements Notificador {
  private notificaciones: NotificacionWeb[] = [];
  private listeners: ((notificaciones: NotificacionWeb[]) => void)[] = [];

  actualizar(pedido: Pedido): void {
    const notificacion: NotificacionWeb = {
      id: `${pedido.idPedido}-${Date.now()}`,
      titulo: `Pedido #${pedido.idPedido} actualizado`,
      mensaje: `Tu pedido está: ${pedido.estado}`,
      fecha: new Date(),
      leida: false,
      pedidoId: pedido.idPedido,
    };

    this.notificaciones.unshift(notificacion);
    console.log(
      "🔔 [NotificadorWeb] Nueva notificación web:",
      notificacion.mensaje
    );
    this.notificarListeners();
  }

  obtenerNotificaciones(): NotificacionWeb[] {
    return this.notificaciones;
  }

  marcarComoLeida(id: string): void {
    const notif = this.notificaciones.find((n) => n.id === id);
    if (notif) {
      notif.leida = true;
      this.notificarListeners();
    }
  }

  marcarTodasComoLeidas(): void {
    this.notificaciones.forEach((n) => (n.leida = true));
    this.notificarListeners();
  }

  contarNoLeidas(): number {
    return this.notificaciones.filter((n) => !n.leida).length;
  }

  // Suscribirse a cambios en las notificaciones
  suscribirse(listener: (notificaciones: NotificacionWeb[]) => void): void {
    this.listeners.push(listener);
  }

  private notificarListeners(): void {
    this.listeners.forEach((listener) => listener([...this.notificaciones]));
  }
}
