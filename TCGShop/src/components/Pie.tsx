import "./Pie.css";
import cartaImg from "./images/Carta.webp";

const anio = new Date().getFullYear();

function Pie() {
  return (
    <footer className="footer">
      <div className="footer-contenido">
        <img src={cartaImg} alt="Logo TCGShop" className="footer-logo" />

        <div className="footer-texto">
          <h3>TCGShop</h3>
          <p>
            Tu tienda de juegos de mesa y cartas coleccionables. Encuentra los
            mejores títulos, descubre ofertas y organiza tu colección en un solo
            lugar.
          </p>
        </div>
      </div>

      <p className="footer-copy">
        © {anio} TCGShop. Todos los derechos reservados.
      </p>
    </footer>
  );
}

export default Pie;
