import type { Producto } from '../types/Producto';
import ProductoCard from './ProductoCard';

interface ProductoListProps {
  productos: Producto[];
  onComprar: (id: number) => void;
}

function ProductoList({ productos, onComprar }: ProductoListProps) {
  if (productos.length === 0) {
    return <p>Este juego todavía no tiene productos.</p>;
  }

  return (
    <ul className="productos-grid">
      {productos.map((producto) => (
        <ProductoCard key={producto.id} producto={producto} onComprar={onComprar} />
      ))}
    </ul>
  );
}

export default ProductoList;