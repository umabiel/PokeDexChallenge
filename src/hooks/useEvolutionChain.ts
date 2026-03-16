import { useQuery } from '@tanstack/react-query';
import { getPokemonSpecies, getEvolutionChain } from '../api/pokemonApi';
import { EvolutionChainLink, EvolutionStage } from '../types/pokemon';

const STALE_TIME = 1000 * 60 * 10; // 10 minutes

const extractIdFromUrl = (url: string): number => {
    const matches = url.match(/\/(\d+)\/?$/);
    return matches ? parseInt(matches[1], 10) : 0;
};

const getSpriteUrl = (id: number): string =>
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

const flattenChain = (link: EvolutionChainLink): EvolutionStage[] => {
    const stages: EvolutionStage[] = [];
    const id = extractIdFromUrl(link.species.url);
    const detail = link.evolution_details[0];

    stages.push({
        id,
        name: link.species.name,
        spriteUrl: getSpriteUrl(id),
        minLevel: detail?.min_level ?? null,
        trigger: detail?.trigger?.name ?? null,
        itemName: detail?.item?.name ?? null,
    });

    for (const next of link.evolves_to) {
        stages.push(...flattenChain(next));
    }

    return stages;
};

export const useEvolutionChain = (pokemonId: number | undefined) => {
    const speciesQuery = useQuery({
        queryKey: ['pokemonSpecies', pokemonId],
        queryFn: () => getPokemonSpecies(pokemonId!),
        enabled: !!pokemonId,
        staleTime: STALE_TIME,
    });

    const evolutionUrl = speciesQuery.data?.evolution_chain?.url;

    const chainQuery = useQuery({
        queryKey: ['evolutionChain', evolutionUrl],
        queryFn: () => getEvolutionChain(evolutionUrl!),
        enabled: !!evolutionUrl,
        staleTime: STALE_TIME,
    });

    const stages = chainQuery.data ? flattenChain(chainQuery.data.chain) : [];

    return {
        stages,
        isLoading: speciesQuery.isLoading || chainQuery.isLoading,
        isError: speciesQuery.isError || chainQuery.isError,
    };
};
