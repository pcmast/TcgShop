import type { Juego } from "../types/Juego";
import JuegoCard from "./JuegoCard";

interface JuegoListProps {
  juegos: Juego[];
}

function JuegoList({ juegos }: JuegoListProps) {
  if (juegos.length === 0) {
    return <p>No se ha encontrado ningún juego.</p>;
  }

  return (
    <ul className="juegos-grid">
      {juegos.map((juego) => (
        <JuegoCard key={juego.id} juego={juego} />
      ))}
    </ul>
  );
}

export default JuegoList;
