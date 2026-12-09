import { Link } from "react-router";
import Card from "../components/Card";

function NoEncontrada() {
  return (
    <Card titulo="Página no encontrada">
      <p>La dirección que has escrito no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </Card>
  );
}

export default NoEncontrada;
