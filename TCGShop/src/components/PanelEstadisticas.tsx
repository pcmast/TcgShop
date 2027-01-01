import type { Producto } from "../types/Producto";
import "./PanelEstadisticas.css";
import {
  contarOferta,
  contarPorTipo,
  precioMedio,
} from "../utils/estadisticas";

interface PanelEstadisticasProps {
  productos: Producto[];
}

function PanelEstadisticas({productos}: PanelEstadisticasProps){
const total = productos.length;
  const media = precioMedio(productos);
  const ofertas = contarOferta(productos);
  const porTipo = contarPorTipo(productos);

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