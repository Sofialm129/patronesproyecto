// Servicio de Pedidos con patrón Observer
import { Pedido } from "../clasesGenerales/Pedido";
import type { Notificador } from "./Notificador";

export class PedidoService {
  private pedidos: Pedido[] = [];
  private observadores: Notificador[] = [];

  obtenerPedido(pedidoId: number): Pedido | undefined {
    return this.pedidos.find((p) => p.idPedido === pedidoId);
  }

  crearPedido(clienteId: number, direccion: string, productos: any[]): Pedido {
    const pedido = new Pedido(clienteId, direccion, productos);
    this.pedidos.push(pedido);
    return pedido;
  }

  actualizarEstado(pedidoId: number, nuevoEstado: string): void {
    const pedido = this.obtenerPedido(pedidoId);
    if (pedido) {
      pedido.estado = nuevoEstado;
      console.log(
        `📋 Estado del pedido #${pedidoId} actualizado a: ${nuevoEstado}`
      );
      this.notificarObservadores(pedido); // 🔥 Observer se activa
    }
  }

  // --- PATRÓN OBSERVER ---
  registrarObservador(obs: Notificador): void {
    this.observadores.push(obs);
    console.log("👁️ Observador registrado");
  }

  eliminarObservador(obs: Notificador): void {
    this.observadores = this.observadores.filter((o) => o !== obs);
    console.log("👁️ Observador eliminado");
  }

  private notificarObservadores(pedido: Pedido): void {
    console.log(
      `🔔 Notificando a ${this.observadores.length} observador(es)...`
    );
    this.observadores.forEach((obs) => obs.actualizar(pedido));
  }
}
