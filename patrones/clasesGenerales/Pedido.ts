// Clase Pedido con todos sus atributos
import type { Camiseta } from "./Camiseta";

export class Pedido {
  private static contadorId = 1;

  idPedido: number;
  estado: string;
  productos: Camiseta[];
  fechaCreacion: Date;
  clienteId: number;
  direccion: string;

  constructor(clienteId: number, direccion = "", productos: Camiseta[] = []) {
    this.idPedido = Pedido.contadorId++;
    this.estado = "Pendiente";
    this.productos = productos;
    this.fechaCreacion = new Date();
    this.clienteId = clienteId;
    this.direccion = direccion;
  }

  calcularTotal(): number {
    return this.productos.reduce(
      (total, producto) => total + producto.precio,
      0
    );
  }
}
