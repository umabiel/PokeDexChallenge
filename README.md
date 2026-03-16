# Pokedex - React Native

Aplicacion movil de Pokedex construida con React Native y Expo. Permite buscar, explorar y ver detalles de Pokemon consumiendo la [PokeAPI](https://pokeapi.co/api/v2).

## Tecnologias

- **React Native** 0.83 con **Expo** 55
- **React** 19 + **TypeScript**
- **TanStack Query** v5 — cache y server state
- **React Native Paper** v5 — componentes de UI (Material Design)
- **Axios** — cliente HTTP
- **Jest** + **React Native Testing Library** — pruebas unitarias e integracion

## Instalacion

```bash
npm install
```

## Ejecucion

```bash
npm start          # Servidor de desarrollo Expo
npm run ios        # Simulador iOS
npm run android    # Emulador Android
```

## Tests

```bash
npm test              # Ejecutar todos los tests
npm run test:watch    # Modo watch
npm run test:coverage # Reporte de cobertura
```

## Lint

```bash
npm run lint    # ESLint sobre src/
```

## Arquitectura

### Separacion de estado

- **Server state** — TanStack Query (`usePokemonList` hook) con 5 minutos de stale time y 2 retries. Maneja fetch, cache, paginacion y revalidacion.
- **Client/UI state** — React Context (`UIContext`) para termino de busqueda, pokemon seleccionado y visibilidad del modal.

### Flujo de datos

```
pokemonApi.ts (Axios, 10s timeout)
  → usePokemonList (TanStack Query, infinite query)
    → useFilteredPokemon (useMemo, filtra por nombre)
      → PokemonList (FlatList, 2 columnas)
```

### Busqueda

SearchBar mantiene estado local y aplica un **debounce de 300ms** antes de actualizar el contexto. `useFilteredPokemon` recalcula la lista filtrada con `useMemo`.

### Modal

El modal usa `Portal` de React Native Paper para renderizar fuera del arbol de componentes, evitando problemas de z-index. Muestra imagen grande, peso, altura, tipos, stats base, cadena evolutiva y movimientos organizados en tabs.

### Optimizaciones

- `React.memo` en componentes frecuentes (PokemonCard, SearchBar, ReloadFAB)
- FlatList: `getItemLayout`, `maxToRenderPerBatch={10}`, `windowSize={5}`
- Skeleton loaders durante la carga inicial

## Estructura del proyecto

```
src/
├── __tests__/          # Tests y mocks
│   └── mocks/
├── api/                # Funciones de llamada a PokeAPI (Axios)
├── components/         # Componentes reutilizables
│   ├── PokemonCard     # Card individual con sprite y tipo
│   ├── PokemonList     # FlatList con grid de 2 columnas
│   ├── PokemonModal    # Modal bottom-sheet con tabs
│   ├── SearchBar       # Barra de busqueda con debounce
│   ├── ReloadFAB       # Boton flotante para recargar
│   ├── StatBar         # Barra de stats base
│   ├── TabBar          # Selector de tabs del modal
│   ├── EvolutionTab    # Tab de cadena evolutiva
│   ├── MovesTab        # Tab de movimientos
│   ├── SkeletonCard    # Placeholder de carga
│   └── SkeletonGrid    # Grid de skeletons
├── context/            # UIContext (estado de UI)
├── hooks/              # Custom hooks
│   ├── usePokemonList  # Infinite query con TanStack Query
│   ├── useFilteredPokemon # Filtrado con useMemo
│   └── useEvolutionChain  # Fetch de cadena evolutiva
├── screens/            # Pantallas
│   └── HomeScreen
├── types/              # Tipos TypeScript
└── utils/              # Utilidades (colores de tipo, formateo)
```

## Extras implementados

- **TypeScript** — Tipado estatico en todo el proyecto
- **React Native Paper** — Componentes Material Design (Searchbar, Modal, Chip, IconButton, FAB)
- **Context API** — Separacion de estado de UI vs servidor
- **Cache inteligente** — TanStack Query con 5 min stale time
- **Infinite scroll** — Paginacion automatica al llegar al final de la lista
- **Cadena evolutiva** — Visualizacion de evoluciones del Pokemon
- **Movimientos** — Lista de movimientos con metodo de aprendizaje
- **Skeleton loaders** — Placeholders animados durante la carga
- **ESLint + Prettier** — Configuracion de linting y formateo
