import { PokemonDetail } from '../../types/pokemon';

export const mockPokemonList: PokemonDetail[] = [
  {
    id: 1,
    name: 'bulbasaur',
    height: 7,
    weight: 69,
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
    stats: [
      { base_stat: 45, effort: 0, stat: { name: 'hp', url: '' } },
      { base_stat: 49, effort: 0, stat: { name: 'attack', url: '' } },
      { base_stat: 49, effort: 0, stat: { name: 'defense', url: '' } },
      { base_stat: 65, effort: 1, stat: { name: 'special-attack', url: '' } },
      { base_stat: 65, effort: 0, stat: { name: 'special-defense', url: '' } },
      { base_stat: 45, effort: 0, stat: { name: 'speed', url: '' } },
    ],
    moves: [
      { move: { name: 'tackle', url: '' }, version_group_details: [{ level_learned_at: 1, move_learn_method: { name: 'level-up', url: '' }, version_group: { name: 'red-blue', url: '' } }] },
      { move: { name: 'vine-whip', url: '' }, version_group_details: [{ level_learned_at: 13, move_learn_method: { name: 'level-up', url: '' }, version_group: { name: 'red-blue', url: '' } }] },
      { move: { name: 'solar-beam', url: '' }, version_group_details: [{ level_learned_at: 0, move_learn_method: { name: 'machine', url: '' }, version_group: { name: 'red-blue', url: '' } }] },
    ],
  },
  {
    id: 4,
    name: 'charmander',
    height: 6,
    weight: 85,
    types: [{ slot: 1, type: { name: 'fire', url: '' } }],
    sprites: {
      front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png',
      other: {
        'official-artwork': {
          front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png',
        },
      },
    },
    stats: [
      { base_stat: 39, effort: 0, stat: { name: 'hp', url: '' } },
      { base_stat: 52, effort: 0, stat: { name: 'attack', url: '' } },
      { base_stat: 43, effort: 0, stat: { name: 'defense', url: '' } },
      { base_stat: 60, effort: 0, stat: { name: 'special-attack', url: '' } },
      { base_stat: 50, effort: 0, stat: { name: 'special-defense', url: '' } },
      { base_stat: 65, effort: 1, stat: { name: 'speed', url: '' } },
    ],
    moves: [
      { move: { name: 'scratch', url: '' }, version_group_details: [{ level_learned_at: 1, move_learn_method: { name: 'level-up', url: '' }, version_group: { name: 'red-blue', url: '' } }] },
      { move: { name: 'ember', url: '' }, version_group_details: [{ level_learned_at: 9, move_learn_method: { name: 'level-up', url: '' }, version_group: { name: 'red-blue', url: '' } }] },
      { move: { name: 'flamethrower', url: '' }, version_group_details: [{ level_learned_at: 0, move_learn_method: { name: 'machine', url: '' }, version_group: { name: 'red-blue', url: '' } }] },
    ],
  },
  {
    id: 25,
    name: 'pikachu',
    height: 4,
    weight: 60,
    types: [{ slot: 1, type: { name: 'electric', url: '' } }],
    sprites: {
      front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
      other: {
        'official-artwork': {
          front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
        },
      },
    },
    stats: [
      { base_stat: 35, effort: 0, stat: { name: 'hp', url: '' } },
      { base_stat: 55, effort: 0, stat: { name: 'attack', url: '' } },
      { base_stat: 40, effort: 0, stat: { name: 'defense', url: '' } },
      { base_stat: 50, effort: 0, stat: { name: 'special-attack', url: '' } },
      { base_stat: 50, effort: 0, stat: { name: 'special-defense', url: '' } },
      { base_stat: 90, effort: 2, stat: { name: 'speed', url: '' } },
    ],
    moves: [
      { move: { name: 'thunder-shock', url: '' }, version_group_details: [{ level_learned_at: 1, move_learn_method: { name: 'level-up', url: '' }, version_group: { name: 'red-blue', url: '' } }] },
      { move: { name: 'quick-attack', url: '' }, version_group_details: [{ level_learned_at: 11, move_learn_method: { name: 'level-up', url: '' }, version_group: { name: 'red-blue', url: '' } }] },
      { move: { name: 'thunderbolt', url: '' }, version_group_details: [{ level_learned_at: 0, move_learn_method: { name: 'machine', url: '' }, version_group: { name: 'red-blue', url: '' } }] },
    ],
  },
];
