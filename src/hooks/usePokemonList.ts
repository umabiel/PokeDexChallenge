import { useQuery } from '@tanstack/react-query';
import { getPokemonList } from '../api/pokemonApi';
import { PokemonDetail } from '../types/pokemon';

const POKEMON_LIST_QUERY_KEY = ['pokemonList'] as const;

const STALE_TIME = 1000 * 60 * 5; // 5 minutes

export const usePokemonList = () => {
    return useQuery({
        queryKey: POKEMON_LIST_QUERY_KEY,
        queryFn: getPokemonList,
        staleTime: STALE_TIME,
        retry: 3, // retry 3 times if the request fails
        retryDelay: 500, // delay 0.5 second between retries
    });
};