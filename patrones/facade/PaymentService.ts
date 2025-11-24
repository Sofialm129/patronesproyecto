// Servicio de Pagos
export class PaymentService {
  procesarPago(monto: number, metodoPago: string): Promise<boolean> {
    return new Promise((resolve) => {
      console.log(`💳 Procesando pago de $${monto} con ${metodoPago}...`)

      // Simulación de procesamiento de pago
      setTimeout(() => {
        const exito = Math.random() > 0.1 // 90% de éxito
        console.log(exito ? "✅ Pago procesado exitosamente" : "❌ Pago rechazado")
        resolve(exito)
      }, 1500)
    })
  }

  rembolsarPago(monto: number): Promise<boolean> {
    return new Promise((resolve) => {
      console.log(`💰 Procesando rembolso de $${monto}...`)

      // Simulación de rembolso
      setTimeout(() => {
        console.log("✅ Rembolso procesado exitosamente")
        resolve(true)
      }, 1000)
    })
  }
}
