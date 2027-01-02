import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import EstrellasValoracion from "./EstrellasValoracion";
import Formulario from "./Formulario";
import ProductoList from "./ProductoList";
import VisorProducto from "./VisorProducto";
import { JUEGOS } from "../data/juegos";
import { PRODUCTOS_INICIALES } from "../data/productosIniciales";
import { describe, it, expect, vi } from "vitest";
describe("ProductoList", () => {
  it("muestra el mensaje de lista vacía", () => {
    render(
      <ProductoList
        productos={[]}
        seleccionadoId={null}
        onComprar={vi.fn()}
        onSeleccionar={vi.fn()}
        onBorrarProducto={vi.fn()}
        onEditarProducto={vi.fn()}
        onAlternarOferta={vi.fn()}
        onValorar={vi.fn()}
      />,
    );
    expect(
      screen.getByText("No hay productos que mostrar."),
    ).toBeInTheDocument();
  });
});

describe("EstrellasValoracion", () => {
  it("llama al callback con las estrellas elegidas", async () => {
    const onValorar = vi.fn();
    render(<EstrellasValoracion valor={0} onValorar={onValorar} />);
    await userEvent.click(screen.getByRole("button", { name: "4 estrellas" }));
    expect(onValorar).toHaveBeenCalledWith(4);
  });

  it("previsualiza al pasar el ratón y vuelve al valor al salir", async () => {
    render(<EstrellasValoracion valor={1} onValorar={vi.fn()} />);
    const tercera = screen.getByRole("button", { name: "3 estrellas" });
    await userEvent.hover(tercera);
    expect(tercera).toHaveTextContent("★");
    await userEvent.unhover(tercera);
    expect(tercera).toHaveTextContent("☆");
  });
});

describe("Formulario", () => {
  function pintar() {
    const onAnadir = vi.fn();
    render(
      <Formulario juego={JUEGOS[0]} onAnadir={onAnadir} onCancelar={vi.fn()} />,
    );
    return onAnadir;
  }

  it("envía un producto válido", async () => {
    const onAnadir = pintar();
    await userEvent.type(screen.getByLabelText("Nombre"), "Dados rojos");
    await userEvent.type(screen.getByLabelText("Precio (€)"), "12,50");
    await userEvent.click(
      screen.getByRole("button", { name: "Añadir producto" }),
    );
    expect(onAnadir).toHaveBeenCalledWith(
      expect.objectContaining({ nombre: "Dados rojos", precio: 12.5 }),
    );
  });

  it("no envía un precio que no cumple la expresión regular", async () => {
    const onAnadir = pintar();
    await userEvent.type(screen.getByLabelText("Nombre"), "Dados rojos");
    await userEvent.type(screen.getByLabelText("Precio (€)"), "abc");
    await userEvent.click(
      screen.getByRole("button", { name: "Añadir producto" }),
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Formato no válido");
    expect(onAnadir).not.toHaveBeenCalled();
  });
});

describe("VisorProducto", () => {
  it("muestra el detalle del producto seleccionado", () => {
    render(
      <VisorProducto
        producto={PRODUCTOS_INICIALES[0]}
        nombreJuego="Warhammer"
      />,
    );
    expect(screen.getByText("Fecha de alta")).toBeInTheDocument();
    expect(screen.getByText("#1")).toBeInTheDocument();
  });
});
