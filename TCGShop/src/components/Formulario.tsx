import { useState, useEffect, useRef } from "react";
import type { Juego } from "../types/Juego";
import type { NuevoProducto, Producto, TipoProducto } from "../types/Producto";
import {
  convertirPrecio,
  validarImagen,
  validarNombre,
  validarPrecio,
} from "../utils/validaciones";
import type { ErroresProducto } from "../utils/validaciones";
import "./Formulario.css";

const SIN_ERRORES: ErroresProducto = { nombre: "", precio: "", imagen: "" };

interface FormularioProps {
  juego: Juego;
  onAnadir: (producto: NuevoProducto) => void;
  productoInicial?: Producto;
  onCancelar: () => void;
}

function Formulario({
  juego,
  onAnadir,
  productoInicial,
  onCancelar,
}: FormularioProps) {
  const [nombre, setNombre] = useState(productoInicial?.nombre ?? "");
  const [tipo, setTipo] = useState<TipoProducto>(
    productoInicial?.tipo ?? "sobre",
  );
  const [precio, setPrecio] = useState(
    productoInicial ? String(productoInicial.precio) : "",
  );
  const [enOferta, setEnOferta] = useState(productoInicial?.enOferta ?? false);
  const [imagen, setImagen] = useState(productoInicial?.imagen ?? "");
  const [errores, setErrores] = useState<ErroresProducto>(SIN_ERRORES);
  const nombreInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (productoInicial) {
      nombreInputRef.current?.focus();
    }
  }, [productoInicial]);

  function marcarError(campo: keyof ErroresProducto, mensaje: string) {
    setErrores((prev) => ({ ...prev, [campo]: mensaje }));
  }

  const manejarEnvio = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nuevosErrores: ErroresProducto = {
      nombre: validarNombre(nombre),
      precio: validarPrecio(precio),
      imagen: validarImagen(imagen),
    };
    setErrores(nuevosErrores);

    const hayErrores = Object.values(nuevosErrores).some((m) => m !== "");
    if (hayErrores) return;

    onAnadir({
      juegoId: juego.id,
      nombre: nombre.trim(),
      tipo,
      precio: convertirPrecio(precio),
      enOferta,
      imagen: imagen.trim() || juego.imagen,
    });

    setNombre("");
    setTipo("sobre");
    setPrecio("");
    setEnOferta(false);
    setImagen("");
    setErrores(SIN_ERRORES);
  };

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <h2>{productoInicial ? "Editar Producto" : "Añadir Producto"}</h2>

      <div className="formulario-campo">
        <label htmlFor="nombre">Nombre</label>
        <input
          ref={nombreInputRef}
          id="nombre"
          type="text"
          value={nombre}
          aria-invalid={errores.nombre !== ""}
          onChange={(e) => setNombre(e.target.value)}
          onBlur={() => marcarError("nombre", validarNombre(nombre))}
          onFocus={() => marcarError("nombre", "")}
        />
        {errores.nombre && (
          <p className="formulario-error" role="alert">
            {errores.nombre}
          </p>
        )}
      </div>

      <div className="formulario-campo">
        <label htmlFor="tipo">Tipo</label>
        <select
          id="tipo"
          value={tipo}
          onChange={(e) => setTipo(e.target.value as TipoProducto)}
        >
          <option value="sobre">sobre</option>
          <option value="mazo">mazo</option>
          <option value="caja">caja</option>
          <option value="accesorio">accesorio</option>
          <option value="miniatura">miniatura</option>
          <option value="libro">libro</option>
        </select>
      </div>

      <div className="formulario-campo">
        <label htmlFor="precio">Precio (€)</label>
        <input
          id="precio"
          type="text"
          inputMode="decimal"
          value={precio}
          aria-invalid={errores.precio !== ""}
          onChange={(e) => setPrecio(e.target.value)}
          onBlur={() => marcarError("precio", validarPrecio(precio))}
          onFocus={() => marcarError("precio", "")}
        />
        {errores.precio && (
          <p className="formulario-error" role="alert">
            {errores.precio}
          </p>
        )}
      </div>

      <div className="formulario-campo formulario-campo--check">
        <label htmlFor="enoferta">¿En oferta?</label>
        <input
          type="checkbox"
          id="enoferta"
          checked={enOferta}
          onChange={(e) => setEnOferta(e.target.checked)}
        />
      </div>

      <div className="formulario-campo">
        <label htmlFor="imagen">Imagen (opcional)</label>
        <input
          id="imagen"
          type="text"
          placeholder="/images/productos/mi-imagen.jpg"
          value={imagen}
          aria-invalid={errores.imagen !== ""}
          onChange={(e) => setImagen(e.target.value)}
          onBlur={() => marcarError("imagen", validarImagen(imagen))}
          onFocus={() => marcarError("imagen", "")}
        />
        {errores.imagen && (
          <p className="formulario-error" role="alert">
            {errores.imagen}
          </p>
        )}
      </div>

      <div className="formulario-acciones">
        <button type="submit">
          {productoInicial ? "Guardar cambios" : "Añadir producto"}
        </button>
        {productoInicial && (
          <button type="button" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default Formulario;
