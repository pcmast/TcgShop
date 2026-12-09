import type { Juego } from "../types/Juego";

export const JUEGOS: Juego[] = [
  {
    id: 1,
    slug: "warhammer",
    nombre: "Warhammer",
    imagen: "/images/warhammer.jpg",
  },
  {
    id: 2,
    slug: "magic",
    nombre: "Magic: The Gathering",
    imagen: "/images/Magic.png",
  },
  {
    id: 3,
    slug: "pokemon",
    nombre: "Pokémon TCG",
    imagen: "/images/Pokemon.jpg",
  },
  { id: 4, slug: "yugioh", nombre: "Yu-Gi-Oh!", imagen: "/images/yugioh.jpg" },
  { id: 5, slug: "catan", nombre: "Catan", imagen: "/images/catan.jpg" },
  {
    id: 6,
    slug: "dnd",
    nombre: "Dungeons & Dragons",
    imagen: "/images/dnd.jpg",
  },
];
