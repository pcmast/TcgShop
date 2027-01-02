import type { Producto } from "../types/Producto";
import "./ProductoCard.css";
import EstrellasValoracion from "./EstrellasValoracion";

interface ProductoCardProps {
  producto: Producto;
  seleccionado: boolean;
  onComprar: (id: number) => void;
  onSeleccionar: (id: number) => void;
  borrarProducto: (id: number) => void;
  onEditarProducto: (id: number) => void;
  onAlternarOferta: (id: number) => void;
  onValorar: (id: number, estrellas: number) => void;
}

function ProductoCard({
  producto,
  seleccionado,
  onComprar,
  onSeleccionar,
  borrarProducto,
  onEditarProducto,
  onAlternarOferta,
  onValorar,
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
      <EstrellasValoracion
        valor={producto.valoracion ?? 0}
        onValorar={(estrellas) => onValorar(producto.id, estrellas)}
      />

      <label className="producto-alternar">
        <input
          type="checkbox"
          checked={producto.enOferta}
          onChange={() => onAlternarOferta(producto.id)}
        />
        En oferta
      </label>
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
        <button
          onClick={() => onEditarProducto(producto.id)}
          aria-label={`Editar ${producto.nombre}`}
        >
          Editar
        </button>
        <button
          onClick={() => borrarProducto(producto.id)}
          aria-label={`Eliminar ${producto.nombre}`}
        >
          Eliminar
        </button>
      </div>
    </li>
  );
}

export default ProductoCard;
