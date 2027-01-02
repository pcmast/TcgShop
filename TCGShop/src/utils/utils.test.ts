import { Coleccion } from "./Coleccion";
import { filtrarProductos, ordenarProductos } from "./filtros";
import { PRODUCTOS_INICIALES } from "../data/productosIniciales";
import { describe, it, expect } from "vitest";
const muestra = PRODUCTOS_INICIALES.slice(0, 3); // precios 64, 139 y 35

describe("filtros", () => {
  it("ordena por precio sin mutar el array original", () => {
    const ordenados = ordenarProductos(muestra, "precio", true);
    expect(ordenados.map((p) => p.precio)).toEqual([35, 64, 139]);
    expect(muestra.map((p) => p.precio)).toEqual([64, 139, 35]);
  });

  it("busca sin distinguir tildes ni mayúsculas", () => {
    const resultado = filtrarProductos(PRODUCTOS_INICIALES, "ALBUM", false);
    expect(resultado).toHaveLength(1);
  });
});

describe("Coleccion", () => {
  it("calcula las estadísticas", () => {
    const coleccion = new Coleccion(muestra);
    expect(coleccion.total()).toBe(3);
    expect(coleccion.contarOferta()).toBe(1);
    expect(coleccion.precioMedio()).toBeCloseTo(79.33);
  });

  it("devuelve 0 de precio medio si está vacía", () => {
    expect(new Coleccion().precioMedio()).toBe(0);
  });
});
