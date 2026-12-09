import type { Producto } from "../types/Producto";
import ProductoCard from "./ProductoCard";

interface ProductoListProps {
  productos: Producto[];
  seleccionadoId: number | null;
  onComprar: (id: number) => void;
  onSeleccionar: (id: number) => void;
}

function ProductoList({
  productos,
  seleccionadoId,
  onComprar,
  onSeleccionar,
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
        />
      ))}
    </ul>
  );
}

export default ProductoList;
