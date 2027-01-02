import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Header from "./Header";
import { describe, it, expect, vi } from "vitest";
describe("Header", () => {
  function pintar(onBusquedaChange = vi.fn()) {
    render(
      <Header
        menuItems={["Inicio", "Ofertas"]}
        carritoMenu="Carrito (3)"
        carrito={[]}
        productos={[]}
        busqueda=""
        onBusquedaChange={onBusquedaChange}
        onComprar={vi.fn()}
        onEliminar={vi.fn()}
        borrarProductos={vi.fn()}
      />,
    );
  }

  it("muestra los datos recibidos por props", () => {
    pintar();
    expect(screen.getByRole("link", { name: "Ofertas" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Carrito (3)" }),
    ).toBeInTheDocument();
  });

  it("avisa al padre de lo que se escribe en el buscador", async () => {
    const onBusquedaChange = vi.fn();
    pintar(onBusquedaChange);
    await userEvent.type(screen.getByPlaceholderText("Buscar juegos..."), "c");
    expect(onBusquedaChange).toHaveBeenCalledWith("c");
  });
});
