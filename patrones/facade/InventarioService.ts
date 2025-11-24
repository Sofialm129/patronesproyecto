// Servicio de Inventario
import { ca, th } from "date-fns/locale";
import { Camiseta } from "../clasesGenerales/Camiseta";

export class InventarioService {
  private stock: Map<number, [Camiseta, number]> = new Map();

  constructor() {
    this.stock.set(1, [
      new Camiseta(1, "S", "Rojo", "Floral", "Algodón", 19.99),
      10,
    ]);
    this.stock.set(2, [
      new Camiseta(1, "M", "Rojo", "Floral", "Algodón", 19.99),
      10,
    ]);
    this.stock.set(3, [
      new Camiseta(2, "M", "Azul", "Geométrico", "Poliéster", 24.99),
      10,
    ]);
    this.stock.set(4, [
      new Camiseta(2, "L", "Azul", "Geométrico", "Poliéster", 24.99),
      10,
    ]);
    this.stock.set(5, [
      new Camiseta(3, "S", "Negro", "Abstracto", "Mezcla", 22.99),
      10,
    ]);
    this.stock.set(6, [
      new Camiseta(3, "L", "Negro", "Abstracto", "Mezcla", 22.99),
      10,
    ]);
  }

  consultarStock(camiseta: Camiseta): number {
    const registro = this.stock.get(camiseta.idCamiseta);
    if (!registro) {
      return 0; // o puedes lanzar un error si prefieres
    }
    const stock = registro[1]; // registro = [Camiseta, stock]
    return stock;
  }

  reservarStock(camisetas: Camiseta[]): boolean {
    console.log("📦 Verificando disponibilidad de stock...");

    // Verificar si hay stock suficiente
    for (const camiseta of camisetas) {
      const stockDisponible = this.consultarStock(camiseta);
      if (stockDisponible <= 0) {
        console.log(
          `❌ Sin stock para ${camiseta.talla}-${camiseta.color}-${camiseta.estampado}`
        );
        return false;
      }
    }

    // Reservar stock
    for (const camiseta of camisetas) {
      const clave = camiseta.idCamiseta;
      const stockActual = this.consultarStock(camiseta);
      this.stock.set(clave, [camiseta, stockActual - 1]);
    }

    console.log("✅ Stock reservado exitosamente");
    return true;
  }

  liberarStock(camisetas: Camiseta[]): void {
    console.log("🔄 Liberando stock...");

    for (const camiseta of camisetas) {
      const clave = camiseta.idCamiseta;
      const stockActual = this.consultarStock(camiseta);
      this.stock.set(clave, [camiseta, stockActual + 1]);
    }
    console.log("✅ Stock liberado");
  }

  devolverCamiseta(idCamiseta: number): Camiseta | undefined {
    const registro = this.stock.get(idCamiseta);
    if (registro) {
      return registro[0];
    }
  }
}
