import type { JuegoCarrito } from "../types/JuegoCarrito";
import type { Producto } from "../types/Producto";
import { PRODUCTOS_INICIALES } from "./productosIniciales";
import type { CriterioOrden } from "../utils/filtros";
const CLAVE = "carrito";
const CLAVE_PRODUCTOS = "productos";
const CLAVE_ORDEN = "orden";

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
  if (texto == null) return PRODUCTOS_INICIALES;

  try {
    const productos: unknown = JSON.parse(texto);
    return Array.isArray(productos)
      ? (productos as Producto[])
      : PRODUCTOS_INICIALES;
  } catch {
    return PRODUCTOS_INICIALES;
  }
}

export function guardarProductos(productos: Producto[]): void {
  localStorage.setItem(CLAVE_PRODUCTOS, JSON.stringify(productos));
}

/** Devuelve el orden guardado; si no es válido, "nombre". */
export function cargarOrden(): CriterioOrden {
  const leido = localStorage.getItem(CLAVE_ORDEN);
  return leido === "precio" ? "precio" : "nombre";
}

/** Recibe el criterio de orden y lo guarda en localStorage. */
export function guardarOrden(criterio: CriterioOrden): void {
  localStorage.setItem(CLAVE_ORDEN, criterio);
}