import type { Producto } from "../types/Producto";
import {
  contarOferta,
  contarPorTipo,
  precioMedio,
} from "../utils/estadisticas";

export class Coleccion {
  productos: Producto[];

  constructor(productos: Producto[] = []) {
    this.productos = [...productos];
  }

  total() {
    return this.productos.length;
  }
  precioMedio() {
    return precioMedio(this.productos);
  }
  contarOferta() {
    return contarOferta(this.productos);
  }
  contarPorTipo() {
    return contarPorTipo(this.productos);
  }
}
