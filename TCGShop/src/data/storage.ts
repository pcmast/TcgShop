import type { JuegoCarrito } from "../types/JuegoCarrito";
import type { Producto } from "../types/Producto";
const CLAVE = "carrito";
const CLAVE_PRODUCTOS = "productosAnadidos";

export function cargar(): JuegoCarrito[] {
  const texto = localStorage.getItem(CLAVE);

  if (texto == null) return [];

  try {
    const Juegos: JuegoCarrito[] = JSON.parse(texto);
    return Juegos;
  } catch {
    return [];
  }
}

export function guardar(juegos: JuegoCarrito[]): void {
  localStorage.setItem(CLAVE, JSON.stringify(juegos));
}

export function cargarProductos(): Producto[] {
  const texto = localStorage.getItem(CLAVE_PRODUCTOS);

  if (texto == null) return [];

  try {
    const productos: unknown = JSON.parse(texto);
    return Array.isArray(productos) ? (productos as Producto[]) : [];
  } catch {
    return [];
  }
}

export function guardarProductos(productos: Producto[]): void {
  localStorage.setItem(CLAVE_PRODUCTOS, JSON.stringify(productos));
}
