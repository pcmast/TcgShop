// Un mensaje de error por campo. Cadena vacía = el campo es válido.
export interface ErroresProducto {
  nombre: string;
  precio: string;
  imagen: string;
}

// Letras (con tildes), números, espacios y los signos habituales en nombres
// de juegos: "Magic: The Gathering", "Dungeons & Dragons", "Yu-Gi-Oh!"
const REGEX_NOMBRE = /^[\p{L}\p{N} :&!'().,-]+$/u;

// Hasta 4 cifras enteras y, opcionalmente, punto o coma con 1 o 2 decimales
const REGEX_PRECIO = /^\d{1,4}([.,]\d{1,2})?$/;

// Ruta local (/images/...) o URL http(s), terminada en una extensión de imagen
const REGEX_IMAGEN = /^(\/images\/|https?:\/\/).+\.(jpg|jpeg|png|webp|avif)$/i;

/**
 * Convierte el texto de un precio a número, aceptando coma o punto decimal.
 * @param texto Texto escrito por el usuario, por ejemplo "12,50"
 * @returns El número correspondiente (12.5), o NaN si no es un número
 */
export function convertirPrecio(texto: string): number {
  return Number(texto.trim().replace(",", "."));
}

/**
 * Valida el nombre de un producto: obligatorio, entre 3 y 60 caracteres y
 * solo con los caracteres permitidos.
 * @param nombre Texto escrito por el usuario
 * @returns El mensaje de error, o "" si el nombre es válido
 */
export function validarNombre(nombre: string): string {
  const limpio = nombre.trim();
  if (limpio === "") return "El nombre es obligatorio.";
  if (limpio.length < 3) return "El nombre debe tener al menos 3 caracteres.";
  if (limpio.length > 60)
    return "El nombre no puede superar los 60 caracteres.";
  if (!REGEX_NOMBRE.test(limpio)) {
    return "Solo se permiten letras, números, espacios y los signos : & ! ' . , -";
  }
  return "";
}

/**
 * Valida el precio: obligatorio, con formato numérico y mayor que 0.
 * @param texto Texto escrito por el usuario, por ejemplo "12,50"
 * @returns El mensaje de error, o "" si el precio es válido
 */
export function validarPrecio(texto: string): string {
  const limpio = texto.trim();
  if (limpio === "") return "El precio es obligatorio.";
  if (!REGEX_PRECIO.test(limpio)) {
    return "Formato no válido. Ejemplos: 12, 12.5 o 12,50 (máximo 2 decimales).";
  }
  if (convertirPrecio(limpio) <= 0) return "El precio debe ser mayor que 0.";
  return "";
}

/**
 * Valida la imagen. Es opcional: si está vacía se considera válida.
 * @param ruta Ruta local (/images/...) o URL http(s) de la imagen
 * @returns El mensaje de error, o "" si está vacía o tiene un formato válido
 */
export function validarImagen(ruta: string): string {
  const limpia = ruta.trim();
  if (limpia === "") return "";
  if (!REGEX_IMAGEN.test(limpia)) {
    return "Debe ser una ruta /images/... o una URL http(s) acabada en .jpg, .jpeg, .png o .webp.";
  }
  return "";
}
