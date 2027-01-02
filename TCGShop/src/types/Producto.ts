export type TipoProducto =
  "sobre" | "mazo" | "caja" | "accesorio" | "miniatura" | "libro";

export interface Producto {
  id: number;
  juegoId: number;
  nombre: string;
  tipo: TipoProducto;
  enOferta: boolean;
  precio: number;
  fechaAlta: string;
  imagen: string;
  valoracion?: number;
}

export type NuevoProducto = Omit<Producto, "id" | "fechaAlta">;
