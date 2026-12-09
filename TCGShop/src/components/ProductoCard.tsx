import type { Producto } from '../types/Producto';
import './ProductoCard.css';

interface ProductoCardProps {
  producto: Producto;
  onComprar: (id: number) => void;
}

function ProductoCard({ producto, onComprar }: ProductoCardProps) {
  return (
    <li className="producto-card">
      <img src={producto.imagen} alt="" />
      <h3>{producto.nombre}</h3>
      <p className="producto-tipo">{producto.tipo}</p>
      <p className="producto-precio">
        {producto.precio} €
        {producto.enOferta && <span className="producto-oferta">Oferta</span>}
      </p>
      <button onClick={() => onComprar(producto.id)} aria-label={`Comprar ${producto.nombre}`}>
        Comprar
      </button>
    </li>
  );
}

export default ProductoCard;