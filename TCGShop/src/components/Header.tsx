import "./Header.css";
import cartaImg from "./images/Carta.webp";
import Carrito from "./Carrito";
import BotonLogin from "./BotonLogin";
import type { JuegoCarrito } from "../types/JuegoCarrito";
import type { Producto } from "../types/Producto";

interface HeaderProps {
  menuItems: string[];
  carritoMenu: string;
  carrito: JuegoCarrito[];
  productos: Producto[];
  busqueda: string;
  onBusquedaChange: (valor: string) => void;
  onComprar: () => void;
  onEliminar: (id: number) => void;
  borrarProductos: (id: number) => void;
  editarProducto?: (id: number) => void;
}

function Header({
  menuItems,
  carritoMenu,
  carrito,
  productos,
  onComprar,
  onEliminar,
  busqueda,
  onBusquedaChange,
}: HeaderProps) {
  return (
    <header className="header">
      <a href="#" className="header-brand">
        <img src={cartaImg} alt="Logo TCGShop" />

        <h1>TCGShop</h1>
      </a>

      <nav className="header-nav">
        {menuItems.map((item) => (
          <a href="#" key={item}>
            {item}
          </a>
        ))}
      </nav>

      <input
        type="search"
        className="header-search"
        placeholder="Buscar juegos..."
        value={busqueda}
        onChange={(e) => onBusquedaChange(e.target.value)}
      />

      <div className="header-actions">
        <Carrito
          texto={carritoMenu}
          carrito={carrito}
          productos={productos}
          onComprar={onComprar}
          onEliminar={onEliminar}
        />

        <BotonLogin />
      </div>
    </header>
  );
}

export default Header;
