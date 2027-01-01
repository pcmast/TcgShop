import type { Producto } from "../types/Producto";
import ProductoCard from "./ProductoCard";

interface ProductoListProps {
  productos: Producto[];
  seleccionadoId: number | null;
  onComprar: (id: number) => void;
  onSeleccionar: (id: number) => void;
  onBorrarProducto: (id: number) => void;
  onEditarProducto: (id: number) => void;
  onAlternarOferta: (id: number) => void;
}

function ProductoList({
  productos,
  seleccionadoId,
  onComprar,
  onSeleccionar,
  onBorrarProducto,
  onEditarProducto,
  onAlternarOferta
}: ProductoListProps) {
  if (productos.length === 0) {
    return <p>Este juego todavía no tiene productos.</p>;
  }

  return (
    <ul className="productos-grid">
      {productos.map((producto) => (
        <ProductoCard
          key={producto.id}
          producto={producto}
          seleccionado={producto.id === seleccionadoId}
          onComprar={onComprar}
          onSeleccionar={onSeleccionar}
          borrarProducto={onBorrarProducto}
          onEditarProducto={onEditarProducto}
          onAlternarOferta={onAlternarOferta}
        />
      ))}
    </ul>
  );
}

export default ProductoList;
