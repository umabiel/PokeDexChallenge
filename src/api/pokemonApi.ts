import axios from 'axios';
import { PokemonListResponse, PokemonDetail, PokemonSpeciesResponse, EvolutionChainResponse } from '../types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';
const POKEMON_LIMIT = 20;

const pokemonApi = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
});

export const getPokemonPage = async (offset: number, limit: number = POKEMON_LIMIT): Promise<PokemonDetail[]> => {
    const {data} = await pokemonApi.get<PokemonListResponse>(`/pokemon?offset=${offset}&limit=${limit}`);

    const details = data.results.map(async (pokemon) =>
        pokemonApi.get<PokemonDetail>(pokemon.url).then((response) => response.data)
    );

    return Promise.all(details);
};

export const getPokemonDetail = async (name: string): Promise<PokemonDetail> => {
    const {data} = await pokemonApi.get<PokemonDetail>(`/pokemon/${name}`);
    return data;
};

export const getPokemonSpecies = async (id: number): Promise<PokemonSpeciesResponse> => {
    const { data } = await pokemonApi.get<PokemonSpeciesResponse>(`/pokemon-species/${id}`);
    return data;
};

export const getEvolutionChain = async (url: string): Promise<EvolutionChainResponse> => {
    const { data } = await axios.get<EvolutionChainResponse>(url, { timeout: 10000 });
    return data;
};

export { POKEMON_LIMIT };
