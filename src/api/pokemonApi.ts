import axios from 'axios';
import { PokemonListResponse, PokemonDetail } from '../types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';
const POKEMON_LIMIT = 20;

// Creamos una instancia de axios para hacer las peticiones a la API de Pokémon
const pokemonApi = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
});

export const getPokemonList = async (): Promise<PokemonDetail[]> => {
    const {data} = await pokemonApi.get<PokemonListResponse>(`/pokemon?limit=${POKEMON_LIMIT}`);

    const details = data.results.map(async (pokemon) => 
        pokemonApi.get<PokemonDetail>(pokemon.url).then((response) => response.data)
    );

    return Promise.all(details);
};

export const getPokemonDetail = async (name: string): Promise<PokemonDetail> => {
    const {data} = await pokemonApi.get<PokemonDetail>(`/pokemon/${name}`);
    return data;
};