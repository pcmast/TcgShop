import type { Producto } from "../types/Producto";
import "./ProductoCard.css";

interface ProductoCardProps {
  producto: Producto;
  seleccionado: boolean;
  onComprar: (id: number) => void;
  onSeleccionar: (id: number) => void;
}

function ProductoCard({
  producto,
  seleccionado,
  onComprar,
  onSeleccionar,
}: ProductoCardProps) {
  return (
    <li
      className={
        seleccionado
          ? "producto-card producto-card--seleccionado"
          : "producto-card"
      }
    >
      <img src={producto.imagen} alt="" />
      <h3>{producto.nombre}</h3>
      <p className="producto-tipo">{producto.tipo}</p>
      <p className="producto-precio">
        {producto.precio} €
        {producto.enOferta && <span className="producto-oferta">Oferta</span>}
      </p>

      <div className="producto-acciones">
        <button
          className="producto-boton-detalle"
          onClick={() => onSeleccionar(producto.id)}
          aria-label={`Ver detalle de ${producto.nombre}`}
        >
          Ver detalle
        </button>
        <button
          onClick={() => onComprar(producto.id)}
          aria-label={`Comprar ${producto.nombre}`}
        >
          Comprar
        </button>
      </div>
    </li>
  );
}

export default ProductoCard;
