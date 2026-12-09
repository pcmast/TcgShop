import { Link, useParams } from 'react-router';
import Card from '../components/Card';
import ProductoList from '../components/ProductoList';
import type { Juego } from '../types/Juego';
import type { Producto } from '../types/Producto';

interface PaginaJuegoProps {
  juegos: Juego[];
  productos: Producto[];
  onComprar: (id: number) => void;
}

function PaginaJuego({ juegos, productos, onComprar }: PaginaJuegoProps) {
  const { slug } = useParams();
  const juego = juegos.find((j) => j.slug === slug);

  if (!juego) {
    return (
      <Card titulo="Juego no encontrado">
        <p>No existe ningún juego con la dirección «{slug}».</p>
        <Link to="/">Volver al inicio</Link>
      </Card>
    );
  }

  const productosDelJuego = productos.filter((p) => p.juegoId === juego.id);

  return (
    <Card titulo={`Productos de ${juego.nombre}`}>
      <Link to="/">Volver a los juegos</Link>
      <ProductoList productos={productosDelJuego} onComprar={onComprar} />
    </Card>
  );
}

export default PaginaJuego;