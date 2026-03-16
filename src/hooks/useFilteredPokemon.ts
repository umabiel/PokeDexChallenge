import { useMemo } from 'react';
import { PokemonDetail } from '../types/pokemon';
import { useUI } from '../context/UIContext';

export const useFilteredPokemon = (pokemonList: PokemonDetail[] | undefined) => {
    const { searchPokemon } = useUI();

    const filteredPokemon = useMemo(() => {
        if (!pokemonList) return [];
        if (!searchPokemon) return pokemonList;

        return pokemonList.filter((pokemon) => pokemon.name.toLowerCase().includes(searchPokemon.toLowerCase()));
    }, [pokemonList, searchPokemon]);

    return filteredPokemon;
};