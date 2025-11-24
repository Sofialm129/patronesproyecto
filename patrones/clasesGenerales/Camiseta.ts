import { th } from "date-fns/locale"

// Clase Camiseta con todos sus atributos
export class Camiseta {
  idCamiseta:number
  talla: string
  color: string
  estampado: string
  material: string
  precio: number

  constructor(idCamiseta: number,talla: string, color: string, estampado: string, material: string, precio: number) {
    this.idCamiseta = idCamiseta
    this.talla = talla
    this.color = color
    this.estampado = estampado
    this.material = material
    this.precio = precio
  }
}
