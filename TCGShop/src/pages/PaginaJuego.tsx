import { Link, useParams } from "react-router";
import Card from "../components/Card";
import ProductoList from "../components/ProductoList";
import VisorProducto from "../components/VisorProducto";
import type { Juego } from "../types/Juego";
import Formulario from "../components/Formulario";
import type { NuevoProducto, Producto } from "../types/Producto";

interface PaginaJuegoProps {
  juegos: Juego[];
  productos: Producto[];
  seleccionadoId: number | null;
  onComprar: (id: number) => void;
  onSeleccionar: (id: number) => void;
  onAnadirProducto: (producto: NuevoProducto) => void;
}

function PaginaJuego({
  juegos,
  productos,
  seleccionadoId,
  onComprar,
  onSeleccionar,
  onAnadirProducto,
}: PaginaJuegoProps) {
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

  const productoSeleccionado = productosDelJuego.find(
    (p) => p.id === seleccionadoId,
  );

  return (
    <Card titulo={`Productos de ${juego.nombre}`}>
      <Link to="/">Volver a los juegos</Link>
      <VisorProducto
        producto={productoSeleccionado}
        nombreJuego={juego.nombre}
      />
      <ProductoList
        productos={productosDelJuego}
        seleccionadoId={seleccionadoId}
        onComprar={onComprar}
        onSeleccionar={onSeleccionar}
      />
      <Formulario juego={juego} onAnadir={onAnadirProducto} />
    </Card>
  );
}

export default PaginaJuego;
