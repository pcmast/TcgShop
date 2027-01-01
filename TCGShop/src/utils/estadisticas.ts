import type { Producto } from "../types/Producto";

/** Recibe productos y devuelve su precio medio (0 si no hay ninguno). */
export function precioMedio(productos: Producto[]) {
  if (productos.length === 0) {
    return 0;
  } else {
    const sumaProductos =
      productos.reduce((acc, n) => acc + n.precio, 0) / productos.length;
    return sumaProductos;
  }
}

/** Recibe productos y devuelve cuántos están en oferta. */
export function contarOferta(productos: Producto[]) {
  return productos.filter((p) => p.enOferta).length;
}

/** Recibe productos y devuelve un objeto con la cantidad de cada tipo. */
export function contarPorTipo(productos: Producto[]): Record<string, number> {
  return productos.reduce<Record<string, number>>((cuenta, p) => {
    cuenta[p.tipo] = (cuenta[p.tipo] ?? 0) + 1;
    return cuenta;
  }, {});
}
