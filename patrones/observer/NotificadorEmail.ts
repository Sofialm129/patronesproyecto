// Implementación del notificador email
import type { Notificador } from "./Notificador";
import type { Pedido } from "../clasesGenerales/Pedido";

export class NotificadorEmail implements Notificador {
  actualizar(pedido: Pedido): void {
    // Simular envío de email
    const email = {
      to: "cliente@ejemplo.com",
      subject: `Pedido #${pedido.idPedido} - ${pedido.estado}`,
      body: `
        Hola,
        
        Tu pedido #${pedido.idPedido} ha sido actualizado.
        
        Estado actual: ${pedido.estado}
        Dirección de envío: ${pedido.direccion}
        Total: $${pedido.calcularTotal().toFixed(2)}
        
        Gracias por tu compra!
      `,
    };

    console.log("📧 [NotificadorEmail] Email enviado:", email);
    // Aquí iría la lógica real de envío de email
  }
}
