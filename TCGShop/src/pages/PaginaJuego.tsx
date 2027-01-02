import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import Card from "../components/Card";
import ProductoList from "../components/ProductoList";
import VisorProducto from "../components/VisorProducto";
import type { Juego } from "../types/Juego";
import Formulario from "../components/Formulario";
import type { NuevoProducto, Producto } from "../types/Producto";
import BarraFiltros from "../components/BarraFiltros";
import {
  filtrarProductos,
  ordenarProductos,
  type CriterioOrden,
} from "../utils/filtros";
import PanelEstadisticas from "../components/PanelEstadisticas";
import { AlmacenTienda } from "../data/storage";

interface PaginaJuegoProps {
  juegos: Juego[];
  productos: Producto[];
  seleccionadoId: number | null;
  onComprar: (id: number) => void;
  onSeleccionar: (id: number) => void;
  onAnadirProducto: (producto: NuevoProducto) => void;
  onBorrarProducto: (id: number) => void;
  onEditarProducto: (id: number, datos: NuevoProducto) => void;
  onAlternarOferta: (id: number) => void;
  onValorar: (id: number, estrellas: number) => void;
}

function PaginaJuego({
  juegos,
  productos,
  seleccionadoId,
  onComprar,
  onSeleccionar,
  onAnadirProducto,
  onBorrarProducto,
  onEditarProducto,
  onAlternarOferta,
  onValorar,
}: PaginaJuegoProps) {
  const { slug } = useParams();
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [texto, setTexto] = useState("");
  const [soloOfertas, setSoloOfertas] = useState(false);
  const [criterio, setCriterio] = useState<CriterioOrden>(
    AlmacenTienda.cargarOrden,
  );
  const [ascendente, setAscendente] = useState(true);

  useEffect(() => {
    AlmacenTienda.guardarOrden(criterio);
  }, [criterio]);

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
  const productosVisibles = ordenarProductos(
    filtrarProductos(productosDelJuego, texto, soloOfertas),
    criterio,
    ascendente,
  );

  const productoSeleccionado = productosDelJuego.find(
    (p) => p.id === seleccionadoId,
  );
  const productoEditando = productosDelJuego.find((p) => p.id === editandoId);

  function manejarCancelarEdicion() {
    setEditandoId(null);
  }

  /** Recibe los datos del formulario y edita o añade según el caso. */
  function manejarGuardar(datos: NuevoProducto) {
    if (productoEditando) {
      onEditarProducto(productoEditando.id, datos);
    } else {
      onAnadirProducto(datos);
    }
    setEditandoId(null);
  }

  return (
    <Card titulo={`Productos de ${juego.nombre}`}>
      <Link to="/">Volver a los juegos</Link>
      <VisorProducto
        producto={productoSeleccionado}
        nombreJuego={juego.nombre}
      />
      <PanelEstadisticas productos={productosDelJuego} />
      <BarraFiltros
        texto={texto}
        soloOfertas={soloOfertas}
        criterio={criterio}
        ascendente={ascendente}
        onTextoChange={setTexto}
        onSoloOfertasChange={setSoloOfertas}
        onCriterioChange={setCriterio}
        onToggleDireccion={() => setAscendente((prev) => !prev)}
      />
      <ProductoList
        productos={productosVisibles}
        seleccionadoId={seleccionadoId}
        onComprar={onComprar}
        onSeleccionar={onSeleccionar}
        onBorrarProducto={onBorrarProducto}
        onEditarProducto={(id) => setEditandoId(id)}
        onAlternarOferta={onAlternarOferta}
        onValorar={onValorar}
      />
      <Formulario
        key={productoEditando?.id ?? "nuevo"}
        juego={juego}
        productoInicial={productoEditando}
        onAnadir={manejarGuardar}
        onCancelar={manejarCancelarEdicion}
      />
    </Card>
  );
}

export default PaginaJuego;
