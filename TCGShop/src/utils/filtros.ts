import type { Producto } from "../types/Producto";
import { normalizar } from "./texto";
export type CriterioOrden = "nombre" | "precio";

/** Recibe productos, un texto y si solo se quieren ofertas; devuelve los que coinciden. */
export function filtrarProductos(
  productos: Producto[],
  texto: string,
  soloOfertas: boolean,
): Producto[] {
  const textoNormalizado = normalizar(texto.trim());
  return productos.filter((producto) => {
    const coincideTexto =
      textoNormalizado === "" ||
      normalizar(producto.nombre).includes(textoNormalizado);

    const coincideOferta = !soloOfertas || producto.enOferta;

    return coincideTexto && coincideOferta;
  });
}

/** Recibe productos, criterio y dirección; devuelve una copia ordenada sin mutar el original. */
export function ordenarProductos(
  productos: Producto[],
  criterio: CriterioOrden,
  ascendente: boolean,
): Producto[] {
  return [...productos].sort((a, b) => {
    let comparacion = 0;

    if (criterio === "precio") {
      comparacion = a.precio - b.precio;
    } else {
      comparacion = a.nombre.localeCompare(b.nombre, "es");
    }

    return ascendente ? comparacion : -comparacion;
  });
}
