import { Link } from "react-router";
import type { Juego } from "../types/Juego";
import "./JuegoCard.css";

interface JuegoCardProps {
  juego: Juego;
}

function JuegoCard({ juego }: JuegoCardProps) {
  return (
    <li className="juego-card">
      <Link to={`/juego/${juego.slug}`}>
        <img src={juego.imagen} alt="" />
        <h3>{juego.nombre}</h3>
      </Link>
    </li>
  );
}

export default JuegoCard;
