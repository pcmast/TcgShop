import { useState } from "react";
import { Route, Routes } from "react-router";
import Header from "./components/Header";
import Pie from "./components/Pie";
import Inicio from "./pages/Inicio";
import PaginaJuego from "./pages/PaginaJuego";
import NoEncontrada from "./pages/NoEncontrada";
import { JUEGOS } from "./data/juegos";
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
  const [productos, setProductos] = useState<Producto[]>(cargarProductos);

  const [carrito, setCarrito] = useState<JuegoCarrito[]>(cargar);
  const [busqueda, setBusqueda] = useState("");
  const [seleccionadoId, setSeleccionadoId] = useState<number | null>(null);
  useEffect(() => {
    guardar(carrito);
  }, [carrito]);
  useEffect(() => {
    guardarProductos(productos);
  }, [productos]);

  function anadirProducto(datos: NuevoProducto) {
    setProductos((prev) => {
      const mayorId = prev.reduce((max, p) => Math.max(max, p.id), 0);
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

  /** Recibe un id y cambia el estado de oferta de ese producto. */
  function alternarOferta(id: number) {
    setProductos(
      productos.map((p) => {
        if (p.id === id) {
          return { ...p, enOferta: !p.enOferta };
        } else {
          return p;
        }
      }),
    );
  }

  /** Recibe un id y, tras confirmar, borra el producto y lo quita del carrito. */
  function borrarProductos(id: number) {
    const producto = productos.find((item) => item.id === id);
    if (!producto) {
      return;
    }
    const confirmado = window.confirm(
      `¿Quieres eliminarlo ${producto.nombre}?.`,
    );
    if (!confirmado) {
      return;
    } else {
      setProductos((prev) => prev.filter((item) => item.id !== id));
      eliminar(producto.id);
      setSeleccionadoId((actual) => (actual === id ? null : actual));
    }
  }

  function onComprar() {
    setCarrito([]);
  }

  /** Recibe un id y los datos nuevos; actualiza el producto conservando id y fecha. */
  function editarProducto(id: number, datos: NuevoProducto) {
    setProductos((prev) =>
      prev.map((producto) =>
        producto.id === id ? { ...producto, ...datos } : producto,
      ),
    );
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
        borrarProductos={borrarProductos}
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
              onBorrarProducto={borrarProductos}
              onEditarProducto={editarProducto}
              onAlternarOferta={alternarOferta}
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
