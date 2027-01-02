import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import App from "./App";
import { describe, it, expect, beforeEach, vi } from "vitest";
function pintar() {
  render(
    <MemoryRouter initialEntries={["/juego/warhammer"]}>
      <App />
    </MemoryRouter>,
  );
}

describe("App", () => {
  beforeEach(() => {
    localStorage.clear();
    // jsdom no implementa el desplazamiento de la ventana
    window.scrollTo = vi.fn();
  });

  it("añade un producto y aparece en la lista", async () => {
    pintar();
    await userEvent.type(screen.getByLabelText("Nombre"), "Dados rojos");
    await userEvent.type(screen.getByLabelText("Precio (€)"), "8");
    await userEvent.click(
      screen.getByRole("button", { name: "Añadir producto" }),
    );
    expect(
      screen.getByRole("heading", { name: "Dados rojos" }),
    ).toBeInTheDocument();
  });

  it("edita el producto elegido", async () => {
    pintar();
    await userEvent.click(
      screen.getByRole("button", { name: "Editar Caja de inicio" }),
    );
    const nombre = screen.getByLabelText("Nombre");
    expect(nombre).toHaveFocus();
    await userEvent.clear(nombre);
    await userEvent.type(nombre, "Caja renovada");
    await userEvent.click(
      screen.getByRole("button", { name: "Guardar cambios" }),
    );
    expect(
      screen.getByRole("heading", { name: "Caja renovada" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Caja de inicio" }),
    ).not.toBeInTheDocument();
  });
});
