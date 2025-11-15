# GuitarLA - React + TypeScript + useReducer

Aplicación de catálogo y carrito de guitarras creada con Vite, React 19 y TypeScript. El estado global del carrito se gestiona con `useReducer`, se persiste en `localStorage` y se actualiza mediante acciones puras que controlan cantidades, límites por producto y limpieza completa.

## Características principales
- Listado estático de guitarras (`src/data/db.ts`) tipado con `Guitar`.
- Carrito global con reducer (`cartReducer`) y derivación de totales con `useMemo`.
- Persistencia del carrito entre sesiones usando `localStorage`.
- Estilos basados en Bootstrap + utilidades propias (`src/index.css`).
- Scripts de desarrollo y build provistos por Vite 7 y TypeScript 5.8.

## Stack
- React 19 + React DOM
- TypeScript estricto
- Vite 7 (dev server y build)
- ESLint 9 con configuración flat

## Requisitos previos
- Node.js ≥ 18.18 (recomendado 20 LTS).
- npm ≥ 10 (instalado junto a Node).
- Git configurado con tus credenciales para subir el repositorio a GitHub.

## Puesta en marcha
1. **Clonar o descargar el proyecto**
   ```bash
   git clone https://github.com/YamilGZ/react_guitarla-ts-ygz.git
   cd react_guitarla-ts-ygz
   ```
2. **Instalar dependencias**
   ```bash
   npm install
   ```
3. **Levantar entorno local**
   ```bash
   npm run dev
   ```
   El servidor queda disponible (por defecto) en `http://localhost:5173`.

## Scripts disponibles
| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con HMR. |
| `npm run build` | Compila TypeScript y genera la versión optimizada en `dist/`. |
| `npm run preview` | Sirve el contenido de `dist/` para pruebas locales después de compilar. |
| `npm run lint` | Ejecuta ESLint sobre todo el proyecto. |

## Variables de entorno
El proyecto no requiere variables de entorno. Todos los datos provienen del archivo `src/data/db.ts`. Si necesitas apuntar a APIs externas, crea un archivo `.env` basado en Vite (`VITE_*`) y documenta las nuevas variables aquí.

## Estructura relevante
```
src/
├─ components/
│  ├─ Header.tsx      # Vista del carrito + totales
│  └─ Guitar.tsx      # Tarjeta individual de guitarra
├─ data/db.ts         # Catálogo inicial
├─ reducers/cart-reducer.ts
├─ types/index.ts     # Tipos compartidos
├─ App.tsx            # Layout principal
└─ main.tsx           # Punto de entrada con ReactDOM
```

## Flujo del carrito
- `App.tsx` inicializa `useReducer(cartReducer, initialState)` y pasa `state.cart` + `dispatch` a los componentes.
- `cartReducer` acepta acciones como `add-to-cart`, `remove-from-cart`, `increase-quantity`, `decrease-quantity` y `clear-cart`.
- Se aplican límites: mínimo 1 y máximo 5 unidades por producto.
- Cada cambio se persiste en `localStorage` mediante un `useEffect`, garantizando que el carrito se recupere al recargar.
