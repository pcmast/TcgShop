import type { JuegoCarrito } from "../types/JuegoCarrito";
const CLAVE = "carrito";

export function cargar(): JuegoCarrito[] {
  const texto = localStorage.getItem(CLAVE);

  if (texto == null) return [];

  try {
    const Juegos: JuegoCarrito[] = JSON.parse(texto);
    return Juegos;
  } catch {
    return [];
  }
}

export function guardar(juegos: JuegoCarrito[]): void {

    localStorage.setItem(CLAVE, JSON.stringify(juegos));

}
