// Singleton para compartir la instancia de TiendaOnline y el carrito
import { TiendaOnline } from "@/patrones/facade/TiendaOnline";
import { Camiseta } from "@/patrones/clasesGenerales/Camiseta";


// Instancia única de la tienda
export const tienda = new TiendaOnline();

// Estado del carrito compartido
let camisa1=tienda.inventarioService.devolverCamiseta(1)
let camisa2=tienda.inventarioService.devolverCamiseta(2)
let camisa3=tienda.inventarioService.devolverCamiseta(3)
let carrito: Camiseta[] = [];
if (camisa1) carrito.push(camisa1);
if (camisa2) carrito.push(camisa2);
if (camisa3) carrito.push(camisa3);

export const getCarrito = () => carrito;

export const setCarrito = (nuevoCarrito: Camiseta[]) => {
  carrito = nuevoCarrito;
};

export const agregarAlCarrito = (camiseta: Camiseta) => {
  carrito.push(camiseta);
};

export const eliminarDelCarrito = (index: number) => {
  carrito.splice(index, 1);
};

export const vaciarCarrito = () => {
  carrito = [];
};

export const calcularTotalCarrito = () => {
  return carrito.reduce((total, item) => total + item.precio, 0);
};
