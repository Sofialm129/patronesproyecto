// Interface para el patrón Observer
import type { Pedido } from "../clasesGenerales/Pedido";

export interface Notificador {
  actualizar(pedido: Pedido): void;
}
