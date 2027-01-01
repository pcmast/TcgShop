import type { Producto } from "../types/Producto";
import "./VisorProducto.css";

interface VisorProductoProps {
  producto: Producto | undefined;
  nombreJuego: string;
}

function VisorProducto({ producto, nombreJuego }: VisorProductoProps) {
  if (!producto) {
    return " Nada Seleccionado";
  }

  return (
    <aside className="visor" aria-label={`Detalle de ${producto.nombre}`}>
      <img src={producto.imagen} alt={producto.nombre} />

      <div className="visor-info">
        <h3>{producto.nombre}</h3>

        <dl className="visor-datos">
          <dt>Juego</dt>
          <dd>{nombreJuego}</dd>

          <dt>Referencia</dt>
          <dd>#{producto.id}</dd>

          <dt>Fecha de alta</dt>
          <dd>{new Date(producto.fechaAlta).toLocaleDateString("es-ES")}</dd>

          <dt>Tipo</dt>
          <dd className="visor-tipo">{producto.tipo}</dd>

          <dt>Precio</dt>
          <dd>
            {producto.precio.toLocaleString("es-ES", {
              style: "currency",
              currency: "EUR",
            })}
            {producto.enOferta && <span className="visor-oferta">Oferta</span>}
          </dd>
        </dl>
      </div>
    </aside>
  );
}

export default VisorProducto;
