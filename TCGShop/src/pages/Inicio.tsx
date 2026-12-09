import Card from "../components/Card";
import JuegoList from "../components/JuegoList";
import type { Juego } from "../types/Juego";

interface InicioProps {
  juegos: Juego[];
}

function Inicio({ juegos }: InicioProps) {
  return (
    <Card titulo="Mis juegos de mesa">
      <JuegoList juegos={juegos} />
    </Card>
  );
}

export default Inicio;
