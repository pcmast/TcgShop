import type { CriterioOrden } from "../utils/filtros";
import "./BarraFiltros.css";

interface BarraFiltrosProps {
  texto: string;
  soloOfertas: boolean;
  criterio: CriterioOrden;
  ascendente: boolean;
  onTextoChange: (valor: string) => void;
  onSoloOfertasChange: (valor: boolean) => void;
  onCriterioChange: (valor: CriterioOrden) => void;
  onToggleDireccion: () => void;
}

function BarraFiltros({
  texto,
  soloOfertas,
  criterio,
  ascendente,
  onTextoChange,
  onSoloOfertasChange,
  onCriterioChange,
  onToggleDireccion,
}: BarraFiltrosProps) {
  return (
    <div className="barra-filtros">
      <label className="barra-filtros-campo">
        <span className="sr-only">Buscar producto</span>
        <input
          type="search"
          placeholder="Buscar por nombre..."
          value={texto}
          onChange={(e) => onTextoChange(e.target.value)}
        />
      </label>

      <label className="barra-filtros-check">
        <input
          type="checkbox"
          checked={soloOfertas}
          onChange={(e) => onSoloOfertasChange(e.target.checked)}
        />
        Solo ofertas
      </label>

      <label className="barra-filtros-campo">
        <span>Ordenar por</span>
        <select
          value={criterio}
          onChange={(e) => onCriterioChange(e.target.value as CriterioOrden)}
        >
          <option value="nombre">Nombre</option>
          <option value="precio">Precio</option>
        </select>
      </label>

      <button
        type="button"
        onClick={onToggleDireccion}
        aria-label={ascendente ? "Orden ascendente" : "Orden descendente"}
        aria-pressed={!ascendente}
        title={ascendente ? "Ascendente" : "Descendente"}
      >
        {ascendente ? "▲" : "▼"}
      </button>
    </div>
  );
}

export default BarraFiltros;
