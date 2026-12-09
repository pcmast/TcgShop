/**
 * Normaliza un texto para poder compararlo sin fijarse en tildes ni mayúsculas.
 * @param texto Texto original, por ejemplo 'Pokémon'
 * @returns El texto sin tildes y en minúsculas, por ejemplo 'pokemon'
 */
export function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
