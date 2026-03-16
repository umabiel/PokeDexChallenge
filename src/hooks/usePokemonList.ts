import { useInfiniteQuery } from '@tanstack/react-query';
import { getPokemonPage, POKEMON_LIMIT } from '../api/pokemonApi';

const POKEMON_LIST_QUERY_KEY = ['pokemonList'] as const;

const STALE_TIME = 1000 * 60 * 5; // 5 minutes

export const usePokemonList = () => {
    const query = useInfiniteQuery({
        queryKey: POKEMON_LIST_QUERY_KEY,
        queryFn: ({ pageParam }) => getPokemonPage(pageParam),
        initialPageParam: 0,
        getNextPageParam: (lastPage, _allPages, lastPageParam) => {
            if (lastPage.length < POKEMON_LIMIT) return undefined;
            return lastPageParam + POKEMON_LIMIT;
        },
        staleTime: STALE_TIME,
    });

    return {
        ...query,
        data: query.data?.pages.flat(),
    };
};
