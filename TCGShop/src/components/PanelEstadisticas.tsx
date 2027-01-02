import type { Producto } from "../types/Producto";
import "./PanelEstadisticas.css";
import { Coleccion } from "../utils/Coleccion";

interface PanelEstadisticasProps {
  productos: Producto[];
}

function PanelEstadisticas({ productos }: PanelEstadisticasProps) {
  const coleccion = new Coleccion(productos);
  const total = coleccion.total();
  const media = coleccion.precioMedio();
  const ofertas = coleccion.contarOferta();
  const porTipo = coleccion.contarPorTipo();

  return (
    <section className="panel-estadisticas">
      <h3>Estadísticas</h3>
      <p>Total de productos: {total}</p>
      <p>Precio medio: {media.toFixed(2)} €</p>
      <p>En oferta: {ofertas}</p>

      <div>
        <h4>Por tipo</h4>
        <ul>
          {Object.entries(porTipo).map(([tipo, cantidad]) => (
            <li key={tipo}>
              {tipo}: {cantidad}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default PanelEstadisticas;
