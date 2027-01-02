import { useState } from "react";
import "./Carrito.css";
import type { JuegoCarrito } from "../types/JuegoCarrito";
import type { Producto } from "../types/Producto";

interface CarritoProps {
  texto: string;
  carrito: JuegoCarrito[];
  productos: Producto[];
  onComprar: () => void;
  onEliminar: (id: number) => void;
}

function Carrito({
  texto,
  carrito,
  productos,
  onComprar,
  onEliminar,
}: CarritoProps) {
  const [abierto, setAbierto] = useState(false);

  const lineas = carrito.flatMap((linea) => {
    const producto = productos.find((p) => p.id === linea.productoid);
    return producto ? [{ producto, cantidad: linea.cantidad }] : [];
  });

  const total = lineas.reduce(
    (acc, l) => acc + l.producto.precio * l.cantidad,
    0,
  );

  return (
    <div className="carrito">
      <button className="carrito-boton" onClick={() => setAbierto(!abierto)}>
        {texto}
      </button>

      {abierto && (
        <div className="carrito-panel">
          <h3>Tu carrito</h3>

          {lineas.length === 0 ? (
            <p>Tu carrito está vacío</p>
          ) : (
            <>
              <ul className="carrito-lista">
                {lineas.map(({ producto, cantidad }) => (
                  <li key={producto.id} className="carrito-linea">
                    <div className="carrito-info">
                      <span className="carrito-nombre">{producto.nombre}</span>
                      <span className="carrito-detalle">
                        {cantidad} × {producto.precio.toFixed(2)} €
                      </span>
                    </div>

                    <span className="carrito-precio">
                      {(producto.precio * cantidad).toFixed(2)} €
                    </span>

                    <button
                      className="carrito-eliminar"
                      onClick={() => onEliminar(producto.id)}
                      aria-label={`Eliminar ${producto.nombre}`}
                      title="Eliminar"
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
              <button
                className="carrito-comprar"
                onClick={() => onComprar()}
                title="comprar"
              >
                Comprar
              </button>

              <p className="carrito-total">
                <strong>Total: {total.toFixed(2)} €</strong>
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default Carrito;
