import { PokemonSpeciesResponse, EvolutionChainResponse } from '../../types/pokemon';

export const mockBulbasaurSpecies: PokemonSpeciesResponse = {
    evolution_chain: {
        url: 'https://pokeapi.co/api/v2/evolution-chain/1/',
    },
    genera: [
        { genus: 'Seed Pokémon', language: { name: 'en' } },
    ],
    gender_rate: 1,
    egg_groups: [{ name: 'monster' }, { name: 'grass' }],
    hatch_counter: 20,
};

export const mockBulbasaurEvolutionChain: EvolutionChainResponse = {
    id: 1,
    chain: {
        species: { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon-species/1/' },
        evolution_details: [],
        evolves_to: [
            {
                species: { name: 'ivysaur', url: 'https://pokeapi.co/api/v2/pokemon-species/2/' },
                evolution_details: [
                    {
                        min_level: 16,
                        trigger: { name: 'level-up', url: '' },
                        item: null,
                    },
                ],
                evolves_to: [
                    {
                        species: { name: 'venusaur', url: 'https://pokeapi.co/api/v2/pokemon-species/3/' },
                        evolution_details: [
                            {
                                min_level: 32,
                                trigger: { name: 'level-up', url: '' },
                                item: null,
                            },
                        ],
                        evolves_to: [],
                    },
                ],
            },
        ],
    },
};
