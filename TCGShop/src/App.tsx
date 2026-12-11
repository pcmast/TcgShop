import { useState } from "react";
import { Route, Routes } from "react-router";
import Header from "./components/Header";
import Pie from "./components/Pie";
import Inicio from "./pages/Inicio";
import PaginaJuego from "./pages/PaginaJuego";
import NoEncontrada from "./pages/NoEncontrada";
import { JUEGOS } from "./data/juegos";
import { PRODUCTOS_INICIALES } from "./data/productosIniciales";
import { normalizar } from "./utils/texto";
import { useEffect } from "react";

import type { JuegoCarrito } from "./types/JuegoCarrito";
import type { NuevoProducto, Producto } from "./types/Producto";
import {
  cargar,
  guardar,
  cargarProductos,
  guardarProductos,
} from "./data/storage";
import "./App.css";

function App() {
  const [productosAnadidos, setProductosAnadidos] = useState<Producto[]>(cargarProductos);
  const productos = [...PRODUCTOS_INICIALES, ...productosAnadidos];

  const [carrito, setCarrito] = useState<JuegoCarrito[]>(cargar);
  const [busqueda, setBusqueda] = useState("");
  const [seleccionadoId, setSeleccionadoId] = useState<number | null>(null);
  useEffect(() => {
    guardar(carrito);
  }, [carrito]);
  useEffect(() => {
    guardarProductos(productosAnadidos);
  }, [productosAnadidos]);

  function anadirProducto(datos: NuevoProducto) {
    setProductosAnadidos((prev) => {
      const mayorId = [...PRODUCTOS_INICIALES, ...prev].reduce(
        (max, p) => Math.max(max, p.id),
        0,
      );
      const nuevo: Producto = {
        ...datos,
        id: mayorId + 1,
        fechaAlta: new Date().toISOString(),
      };
      return [...prev, nuevo];
    });
  }

  function comprar(id: number) {
    setCarrito((prev) => {
      const yaEsta = prev.some((linea) => linea.productoid === id);

      if (yaEsta) {
        return prev.map((linea) =>
          linea.productoid === id
            ? { ...linea, cantidad: linea.cantidad + 1 }
            : linea,
        );
      }
      return [...prev, { productoid: id, cantidad: 1 }];
    });
  }
  function eliminar(id: number) {
    setCarrito((prev) => prev.filter((linea) => linea.productoid !== id));
  }
  function onComprar(){
    setCarrito([]);
  }

  const unidadesEnCarrito = carrito.reduce(
    (total, linea) => total + linea.cantidad,
    0,
  );

  const juegosFiltrados = JUEGOS.filter((j) =>
    normalizar(j.nombre).includes(normalizar(busqueda.trim())),
  );

  return (
    <div className="app">
      <Header
        menuItems={["Inicio", "Catálogo de juegos", "Ofertas", "Mi Colección"]}
        carritoMenu={`🛒 Carrito (${unidadesEnCarrito})`}
        carrito={carrito}
        productos={productos}
        onComprar={onComprar}
        onEliminar={eliminar}
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
      />

      <Routes>
        <Route path="/" element={<Inicio juegos={juegosFiltrados} />} />
        <Route
          path="/juego/:slug"
          element={
            <PaginaJuego
              juegos={JUEGOS}
              productos={productos}
              seleccionadoId={seleccionadoId}
              onComprar={comprar}
              onSeleccionar={setSeleccionadoId}
              onAnadirProducto={anadirProducto}
            />
          }
        />
        <Route path="*" element={<NoEncontrada />} />
      </Routes>

      <Pie />
    </div>
  );
}

export default App;
