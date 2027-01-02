import { AlmacenTienda } from "./storage";
import { PRODUCTOS_INICIALES } from "./productosIniciales";
import { describe, it, expect, beforeEach } from "vitest";
describe("AlmacenTienda", () => {
  beforeEach(() => localStorage.clear());

  it("guarda y recupera el carrito", () => {
    AlmacenTienda.guardarCarrito([{ productoid: 1, cantidad: 2 }]);
    expect(AlmacenTienda.cargarCarrito()).toEqual([
      { productoid: 1, cantidad: 2 },
    ]);
  });

  it("descarta un JSON inválido", () => {
    localStorage.setItem(AlmacenTienda.CLAVE_PRODUCTOS, "{roto");
    expect(AlmacenTienda.cargarProductos()).toEqual(PRODUCTOS_INICIALES);
  });

  it("descarta un JSON válido con estructura incorrecta", () => {
    localStorage.setItem(AlmacenTienda.CLAVE, '{"hola":1}');
    localStorage.setItem(AlmacenTienda.CLAVE_PRODUCTOS, "[1,2,3]");
    expect(AlmacenTienda.cargarCarrito()).toEqual([]);
    expect(AlmacenTienda.cargarProductos()).toEqual(PRODUCTOS_INICIALES);
  });
});
