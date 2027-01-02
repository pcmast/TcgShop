import { useState } from "react";
import "./EstrellasValoracion.css";

interface EstrellasValoracionProps {
  valor: number;
  onValorar: (estrellas: number) => void;
}

function EstrellasValoracion({ valor, onValorar }: EstrellasValoracionProps) {
  const [previa, setPrevia] = useState(0);
  const mostradas = previa || valor;

  return (
    <div className="estrellas">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          className="estrella"
          key={n}
          type="button"
          aria-label={`${n} estrellas`}
          onMouseEnter={() => setPrevia(n)}
          onMouseLeave={() => setPrevia(0)}
          onClick={() => onValorar(n)}
        >
          {n <= mostradas ? "★" : "☆"}
        </button>
      ))}
    </div>
  );
}

export default EstrellasValoracion;
