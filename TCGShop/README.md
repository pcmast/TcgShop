
# TCGShop

Tienda de juegos de mesa y cartas coleccionables (Warhammer, Magic, Pokémon, Yu-Gi-Oh!, Catan y Dungeons & Dragons). En cada juego se pueden ver, buscar, ordenar, añadir, editar, valorar y borrar productos, y comprarlos con un carrito.

- **Autor:** Pedro Castaño Marín
- **Curso:** 2 DAW
- **Repositorio:** [github.com/pcmast/TcgShop.git](https://github.com/pcmast/TcgShop.git)

Hecha con React, TypeScript y Vite.

## Instalación y comandos

| Comando                  | Para qué sirve                    |
| ------------------------ | ---------------------------------- |
| `npm install`          | Instalar las dependencias          |
| `npm run dev`          | Arrancar en modo desarrollo        |
| `npm run test:run`     | Ejecutar las pruebas               |
| `npm run build`        | Comprobar tipos y compilar         |
| `npm run lint`         | Analizar el código                |
| `npm run format`       | Formatear con Prettier             |
| `npm run format:check` | Comprobar el formato sin cambiarlo |

## Árbol de componentes

```text
App                      estado: productos, carrito, busqueda, seleccionadoId
├── Header               props: menuItems, carritoMenu, carrito, productos, busqueda,
│   │                           onBusquedaChange, onComprar, onEliminar, borrarProductos
│   ├── Carrito          estado: abierto
│   │                    props: texto, carrito, productos, onComprar, onEliminar
│   └── BotonLogin       sin props
├── Inicio               props: juegos
│   └── Card             props: titulo, children
│       └── JuegoList    props: juegos
│           └── JuegoCard            props: juego
├── PaginaJuego          estado: editandoId, texto, soloOfertas, criterio, ascendente
│   │                    props: juegos, productos, seleccionadoId, onComprar, onSeleccionar,
│   │                           onAnadirProducto, onBorrarProducto, onEditarProducto,
│   │                           onAlternarOferta, onValorar
│   └── Card             props: titulo, children
│       ├── VisorProducto        props: producto, nombreJuego
│       ├── PanelEstadisticas    props: productos
│       ├── BarraFiltros         props: texto, soloOfertas, criterio, ascendente,
│       │                               onTextoChange, onSoloOfertasChange,
│       │                               onCriterioChange, onToggleDireccion
│       ├── ProductoList         props: productos, seleccionadoId, onComprar, onSeleccionar,
│       │   │                           onBorrarProducto, onEditarProducto,
│       │   │                           onAlternarOferta, onValorar
│       │   └── ProductoCard     props: producto, seleccionado, onComprar, onSeleccionar,
│       │       │                       borrarProducto, onEditarProducto,
│       │       │                       onAlternarOferta, onValorar
│       │       └── EstrellasValoracion  estado: previa · props: valor, onValorar
│       └── Formulario           estado: nombre, tipo, precio, enOferta, imagen, errores
│                                props: juego, onAnadir, productoInicial, onCancelar
├── NoEncontrada         sin props (usa Card)
└── Pie                  sin props
```

## Objetos predefinidos utilizados

| Objeto           | Para qué                                                                 |
| ---------------- | ------------------------------------------------------------------------- |
| `Array`        | `map`, `filter`, `reduce`, `find`, `some`, `every` y `sort` |
| `Object`       | `Object.entries` y `Object.values` en estadísticas y errores         |
| `Date`         | Fecha de alta de los productos y año del pie                             |
| `Math`         | `Math.max` para calcular el siguiente id                                |
| `String`       | `trim`, `includes`, `localeCompare`, `normalize` y `replace`    |
| `Number`       | Convertir el precio escrito a número                                     |
| `JSON`         | Guardar y leer datos de `localStorage`                                  |
| `RegExp`       | Validar nombre, precio e imagen                                           |
| `window`       | `confirm` antes de borrar y `scrollTo` al ver un detalle              |
| `document`     | `document.title` con las unidades del carrito                           |
| `localStorage` | Conservar productos, carrito y orden                                      |

## Más allá del tutorial

| Tipo              | Qué                                       | Dónde                                                |
| ----------------- | ------------------------------------------ | ----------------------------------------------------- |
| Componente propio | Visor del producto                         | `src/components/VisorProducto.tsx`                  |
| Componente propio | Búsqueda y ordenación                    | `src/components/BarraFiltros.tsx`                   |
| Componente propio | Panel de estadísticas                     | `src/components/PanelEstadisticas.tsx`              |
| Componente propio | Valoración con estrellas (reutilizable)   | `src/components/EstrellasValoracion.tsx`            |
| Componente propio | Carrito desplegable                        | `src/components/Carrito.tsx`                        |
| Obligatoria       | Selección y visor                         | `App.tsx:23`, `VisorProducto.tsx:9`               |
| Obligatoria       | Edición con el mismo formulario           | `App.tsx:124`, `PaginaJuego.tsx:84`               |
| Obligatoria       | Búsqueda, ordenación y filtro combinados | `utils/filtros.ts:6` y `:24`, `PaginaJuego.tsx` |
| Elegida           | Estrellas con previsualización            | `EstrellasValoracion.tsx:21`                        |
| Elegida           | Foco con `useRef` al editar              | `Formulario.tsx:38`                                 |

## Criterios de evaluación

Las rutas son relativas a `src/`.

### RA 3

| Criterio | Dónde se comprueba                                                              |
| -------- | -------------------------------------------------------------------------------- |
| a        | `App.tsx:36` (`reduce`, `Math`), `utils/validaciones.ts:10` (`RegExp`) |
| b        | `App.tsx:138` y `:144`, `data/storage.ts:34`                               |
| c        | `App.tsx:137` (`document.title`)                                             |
| d        | `components/ProductoList.tsx:31`, `components/VisorProducto.tsx:9`           |
| e        | `App.tsx:75` y `:106` (`window.confirm`)                                   |
| f        | No se evalúa en esta práctica                                                  |
| g        | `data/storage.ts:34`                                                           |
| h        | Comentarios en `data/storage.ts` y `utils/`; pruebas `*.test.ts(x)`        |

### RA 4

| Criterio | Dónde se comprueba                                                     |
| -------- | ----------------------------------------------------------------------- |
| a        | `data/storage.ts:45` (`JSON.parse`), `utils/validaciones.ts:24`   |
| b        | `utils/filtros.ts:6`, `utils/validaciones.ts:33`                    |
| c        | `App.tsx:52` y `:96` (actualizaciones inmutables con `map`)       |
| d        | `App.tsx:16` y `:19`                                                |
| e        | `utils/estadisticas.ts:9`, `:16` y `:21`, `utils/filtros.ts:29` |
| f        | `utils/Coleccion.ts:8`, `data/storage.ts:34`                        |
| g        | `types/Producto.ts:4`                                                 |
| h        | `utils/Coleccion.ts:15`, `data/storage.ts:40`                       |
| i        | `components/PanelEstadisticas.tsx:10`, `App.tsx:16`                 |
| j        | Servicio de almacenamiento (`data/storage.ts:34`) y componentes       |
| k        | Comentarios y pruebas                                                   |

### RA 5

| Criterio | Dónde se comprueba                                                                |
| -------- | ---------------------------------------------------------------------------------- |
| a        | `components/Formulario.tsx:92` a `:94`                                         |
| b        | `components/Formulario.tsx:50` y `:51` (evento tipado, `preventDefault`)     |
| c        | `onChange`, `onBlur`, `onFocus`, `onSubmit`, `onClick`, `onMouseEnter` |
| d        | `components/EstrellasValoracion.tsx:21` a `:23`                                |
| e        | `components/Formulario.tsx:81`                                                   |
| f        | `components/Formulario.tsx:53` y `:93`                                         |
| g        | `utils/validaciones.ts:10`, `:13` y `:16`                                    |
| h        | `App.test.tsx`, `components/componentes.test.tsx`                              |
