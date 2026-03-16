import { PokemonDetail } from '../../types/pokemon';

// Tres Pokémon con datos reales — suficientes para probar:
// - Filtrado (nombres distintos)
// - Tipos (Bulbasaur tiene 2 tipos, los otros 1)
// - Conversiones (peso/altura con valores conocidos para verificar)
export const mockPokemonList: PokemonDetail[] = [
  {
    id: 1,
    name: 'bulbasaur',
    height: 7,          // 0.7m
    weight: 69,         // 6.9kg
    types: [
      { slot: 1, type: { name: 'grass', url: '' } },
      { slot: 2, type: { name: 'poison', url: '' } },
    ],
    sprites: {
      front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',
      other: {
        'official-artwork': {
          front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png',
        },
      },
    },
  },
  {
    id: 4,
    name: 'charmander',
    height: 6,          // 0.6m
    weight: 85,         // 8.5kg
    types: [{ slot: 1, type: { name: 'fire', url: '' } }],
    sprites: {
      front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png',
      other: {
        'official-artwork': {
          front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png',
        },
      },
    },
  },
  {
    id: 25,
    name: 'pikachu',
    height: 4,          // 0.4m
    weight: 60,         // 6.0kg
    types: [{ slot: 1, type: { name: 'electric', url: '' } }],
    sprites: {
      front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
      other: {
        'official-artwork': {
          front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
        },
      },
    },
  },
];