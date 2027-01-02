import type { JuegoCarrito } from "../types/JuegoCarrito";
import type { Producto } from "../types/Producto";
import { PRODUCTOS_INICIALES } from "./productosIniciales";
import type { CriterioOrden } from "../utils/filtros";

/** Comprueba que un valor desconocido tiene la forma de un Producto. */
function esProducto(valor: unknown): valor is Producto {
  if (typeof valor !== "object" || valor === null) return false;
  const p = valor as Record<string, unknown>;

  return (
    typeof p.id === "number" &&
    typeof p.juegoId === "number" &&
    typeof p.nombre === "string" &&
    typeof p.tipo === "string" &&
    typeof p.enOferta === "boolean" &&
    typeof p.precio === "number" &&
    typeof p.fechaAlta === "string" &&
    typeof p.imagen === "string" &&
    (p.valoracion === undefined || typeof p.valoracion === "number")
  );
}
/** Comprueba que un valor desconocido es una línea del carrito. */
function esLineaCarrito(valor: unknown): valor is JuegoCarrito {
  if (typeof valor !== "object" || valor === null) return false;
  const linea = valor as Record<string, unknown>;

  return (
    typeof linea.productoid === "number" && typeof linea.cantidad === "number"
  );
}

/** Servicio que guarda y recupera los datos de la tienda en localStorage. */
export const AlmacenTienda = {
  CLAVE: "carrito",
  CLAVE_PRODUCTOS: "productos",
  CLAVE_ORDEN: "orden",

  /** Devuelve el carrito guardado; si no hay o el JSON falla, uno vacío. */
  cargarCarrito(): JuegoCarrito[] {
    const texto = localStorage.getItem(AlmacenTienda.CLAVE);
    if (texto == null) return [];

    try {
      const lineas: unknown = JSON.parse(texto);
      return Array.isArray(lineas) && lineas.every(esLineaCarrito)
        ? lineas
        : [];
    } catch {
      return [];
    }
  },

  /** Recibe el carrito y lo guarda. */
  guardarCarrito(carrito: JuegoCarrito[]): void {
    localStorage.setItem(AlmacenTienda.CLAVE, JSON.stringify(carrito));
  },

  /** Devuelve los productos guardados o, si no son válidos, los iniciales. */
  cargarProductos(): Producto[] {
    const texto = localStorage.getItem(AlmacenTienda.CLAVE_PRODUCTOS);
    if (texto == null) return PRODUCTOS_INICIALES;

    try {
      const productos: unknown = JSON.parse(texto);
      return Array.isArray(productos) && productos.every(esProducto)
        ? (productos as Producto[])
        : PRODUCTOS_INICIALES;
    } catch {
      return PRODUCTOS_INICIALES;
    }
  },

  /** Recibe los productos y los guarda. */
  guardarProductos(productos: Producto[]): void {
    localStorage.setItem(
      AlmacenTienda.CLAVE_PRODUCTOS,
      JSON.stringify(productos),
    );
  },

  /** Devuelve el orden guardado; si no es válido, "nombre". */
  cargarOrden(): CriterioOrden {
    const leido = localStorage.getItem(AlmacenTienda.CLAVE_ORDEN);
    return leido === "precio" ? "precio" : "nombre";
  },

  /** Recibe el criterio de orden y lo guarda. */
  guardarOrden(criterio: CriterioOrden): void {
    localStorage.setItem(AlmacenTienda.CLAVE_ORDEN, criterio);
  },
};
